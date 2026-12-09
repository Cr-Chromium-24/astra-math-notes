// Exact dyadic-cell verifier for both chiralities of the two-hex overlay.
// g++ -O2 -std=c++17 verify_two_hex_opposite.cpp -o /tmp/opposite
// /tmp/opposite 21 8 1600 120000 opposite
// /tmp/opposite 21 8 1600 140000 same
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <limits>
#include <string>
#include <vector>

using I=std::int64_t;
using V=std::array<I,2>;
using T=std::array<I,3>;
using P=std::array<int,7>;
constexpr I U=1000000;
constexpr V c{1,2}, d{-2,3};
int mod(I v,int m){v%=m;return int(v<0?v+m:v);}
V add(V p,V q){return {p[0]+q[0],p[1]+q[1]};}
V sub(V p,V q){return {p[0]-q[0],p[1]-q[1]};}
V mul(V p,I s){return {s*p[0],s*p[1]};}
V rot(V p){return {-p[1],p[0]+p[1]};}
V R7(V p){return {-3*p[0]-8*p[1],8*p[0]+5*p[1]};}
V J7(V p){return {5*p[0]+8*p[1],-8*p[0]-3*p[1]};}
V Cinv7(V p){return {3*p[0]+2*p[1],-2*p[0]+p[1]};}
T nor(V p){return {2*p[0]+p[1],p[0]+2*p[1],p[1]-p[0]};}
I area_norm(V p){return p[0]*p[0]+p[0]*p[1]+p[1]*p[1];}
I fl(I x,I n){return x>=0? x/n : -(((-x)+n-1)/n);}
int hp(V a){return mod(a[0]+3*a[1],7);}
int hm(V a){return mod(a[0]+5*a[1],7);}

// q/n is the midpoint of the box in the native grid's axial coordinates.
// With extra coordinate radii given by radius[], find the one tile containing
// the entire closed translated box, or return -1. A contains test is strict.
int stable(V q,I n,const T& radius,bool mirrored,I inset){
    const auto X=fl(q[0],n),Y=fl(q[1],n);
    for(I i=X;i<=X+1;++i)for(I j=Y;j<=Y+1;++j){
        T s=nor(sub(q,mul({i,j},n)));
        if(s[0]<0)s[0]=-s[0];
        if(s[1]<0)s[1]=-s[1];
        if(s[2]<0)s[2]=-s[2];
        if(U*(s[0]+radius[0])<(U-inset)*n &&
           U*(s[1]+radius[1])<(U-inset)*n &&
           U*(s[2]+radius[2])<(U-inset)*n)
            return mirrored?hm({i,j}):hp({i,j});
    }
    return -1;
}

struct Site{
    V p;
    int a;
    std::array<int,12> edge;
};
struct Box{int x,y,k; std::vector<int> p;};
struct Result{bool hole=false;int direct=0,reach=0;std::vector<int> fail;int starts=0,good=0,walk=0;I radius_sq=0;
};

struct Grid{
    int N;
    I inset;
    bool mirrored;
    std::array<V,12> steps{};
    std::vector<Site> A;
    std::vector<P> perms;
    std::vector<int> key;
    explicit Grid(int n,I eta,bool mirror):N(n),inset(eta),mirrored(mirror),key(49*n*n,-1){
        assert(n>0 && n%21==0 && n<=84);
        assert(hp(c)==0 && hp(d)==0);
        assert(J7(c)==mul({3,-2},7) && J7(d)==mul({2,1},7));
        assert(hm({3,-2})==0 && hm({2,1})==0);
        assert(J7(R7({1,0}))==mul({1,0},49));
        assert(J7(R7({0,1}))==mul({0,1},49));
        for(I i=-2*N;i<=N;++i)for(I j=0;j<=5*N;++j){
            const V p{i,j}, q=Cinv7(p);
            if(q[0]<0 || q[0]>=7*N || q[1]<0 || q[1]>=7*N) continue;
            int k=int(q[0]*(7*N)+q[1]); assert(key[k]<0);
            key[k]=int(A.size()); A.push_back({p,stable(p,N,{0,0,0},false,inset),{}});
        }
        assert(A.size()==7*std::size_t(N)*std::size_t(N));
        V h{2*N/3,2*N/3};
        for(int j=0;j<6;++j){
            steps[j]=h; const V f=R7(h);
            assert(f[0]%7==0 && f[1]%7==0);
            steps[j+6]={f[0]/7,f[1]/7}; h=rot(h);
        }
        for(const V v:steps) assert(3*area_norm(v)==4*I(N)*I(N));
        for(auto& a:A)for(int j=0;j<12;++j){
            const V z=Cinv7(add(a.p,steps[j]));
            int k=mod(z[0],7*N)*(7*N)+mod(z[1],7*N);
            assert(key[k]>=0);a.edge[j]=key[k];
        }
        P p{0,1,2,3,4,5,6};
        do{perms.push_back(p);}while(std::next_permutation(p.begin()+1,p.end()));
        assert(perms.size()==720);
    }

    // A common denominator for the midpoint t and the two half-widths.
    // At depth k, t=[(2x+1)c+(2y+1)d]/2^(k+1), with each half-width 1/2^(k+1).
    I lifted_rectangle_bound(int site,int last,const std::vector<int>& prev,
                             const std::vector<int>& incoming)const{
        std::vector<V> vertices{{0,0},mul(steps[last],-1)};
        while(prev[site]>=0){
            vertices.push_back(sub(vertices.back(),steps[incoming[site]]));
            site=prev[site];
        }
        I best=std::numeric_limits<I>::max();
        for(int j=0;j<3;++j){
            I ix=0,ax=0,iy=0,ay=0;
            for(auto& p:vertices){
                const I a=2*p[0]+p[1],b=p[1];
                ix=std::min(ix,a); ax=std::max(ax,a);
                iy=std::min(iy,b); ay=std::max(ay,b);
                p=rot(p);
            }
            best=std::min(best,3*(ax-ix)*(ax-ix)+9*(ay-iy)*(ay-iy));
        }
        return best;
    }
    Result classify(V t_num,I t_den,I h_num,const std::vector<int>& ids)const{
        std::vector<int> b(A.size(),-1), starts;
        const T rc=nor(mirrored?J7(c):c),rd=nor(mirrored?J7(d):d);
        T rad{};
        for(int j=0;j<3;++j) rad[j]=N*h_num*(std::llabs(rc[j])+std::llabs(rd[j]));
        Result G;
        for(std::size_t i=0;i<A.size();++i){
            if(A[i].a<0)continue;
            const V q=sub(mul(A[i].p,t_den),mul(t_num,N));
            int z=stable(mirrored?J7(q):q,(mirrored?7:1)*N*t_den,rad,mirrored,inset);
            b[i]=z;
            if(z<0)continue;
            ++G.good;
            if(z==0){
                if(A[i].a==0){G.hole=true;return G;}
                starts.push_back(i);
            }
        }
        G.starts=int(starts.size());
        bool direct[7][7]={};
        for(const int i:starts)for(const int j:A[i].edge)if(A[j].a==0 && b[j]>0)
            direct[A[i].a][b[j]]=true;
        std::vector<int> seen(A.size(),-1),dist(A.size()),queue,prev(A.size()),incoming(A.size());
        for(const int id:ids){
            const P& f=perms[id]; bool bad=false;
            for(int k=1;k<7;++k)if(direct[k][f[k]]){bad=true;break;}
            if(bad){++G.direct;G.walk=std::max(1,G.walk);G.radius_sq=std::max(G.radius_sq,16*I(N)*N);continue;}
            queue=starts; for(const int j:starts){seen[j]=id;dist[j]=0;prev[j]=-1;}
            for(std::size_t head=0;head<queue.size()&&!bad;++head){
                const int i=queue[head];
                assert(A[i].a>0);
                const int want=f[A[i].a];
                for(int e=0;e<12;++e){
                    const int j=A[i].edge[e];
                    if(b[j]!=want || seen[j]==id)continue;
                    if(A[j].a==0){
                        bad=true;G.walk=std::max(G.walk,dist[i]+1);
                        G.radius_sq=std::max(G.radius_sq,lifted_rectangle_bound(i,e,prev,incoming));
                        break;
                    }
                    assert(A[j].a>0);
                    seen[j]=id;dist[j]=dist[i]+1;prev[j]=i;incoming[j]=e;queue.push_back(j);
                }
            }
            if(bad)++G.reach; else G.fail.push_back(id);
        }
        return G;
    }
};
int main(int argc,char**argv){
    int N=argc>1?std::atoi(argv[1]):21;
    int depth=argc>2?std::atoi(argv[2]):6;
    int cap=argc>3?std::atoi(argv[3]):1000;
    I inset=argc>4?std::atoll(argv[4]):10000;
    const std::string chirality=argc>5?argv[5]:"opposite";
    assert(chirality=="same" || chirality=="opposite");
    assert(0<=depth && depth<=24 && 1<=cap&&cap<=200000);
    assert(0<=inset && inset<U);
    const Grid G(N,inset,chirality=="opposite");
    std::vector<int> all(720);for(int i=0;i<720;++i)all[i]=i;
    const auto pt=G.classify(add(c,d),3,0,all);
    std::cout<<"exact isolated pose (c+d)/3: open joint hole="<<pt.hole
        <<" direct matchings "<<pt.direct<<" other directed "<<pt.reach
        <<" unresolved "<<pt.fail.size()<<" stable sites "<<pt.good<<"\n";
    std::vector<Box> work;work.push_back({0,0,0,all});
    int used=0, holes=0, allwalks=0, fail=0, maxwalk=0;
    I maxradius=0;
    std::vector<Box> unresolved;
    while(!work.empty() && used<cap){
        Box a=std::move(work.back());work.pop_back();++used;
        const auto R=G.classify(add(mul(c,2*a.x+1),mul(d,2*a.y+1)),
                            I(1)<<(a.k+1),1,a.p);
        maxwalk=std::max(maxwalk,R.walk);
        maxradius=std::max(maxradius,R.radius_sq);
        if(R.hole){++holes;continue;}
        if(R.fail.empty()){++allwalks;continue;}
        if(a.k>=depth){++fail;unresolved.push_back({a.x,a.y,a.k,R.fail});continue;}
        for(int i=1;i>=0;--i)for(int j=1;j>=0;--j)
            work.push_back({2*a.x+i,2*a.y+j,a.k+1,R.fail});
    }
    std::cout<<chirality<<" grid "<<N<<", inset "<<inset<<"/"<<U<<": "<<used<<" boxes, "<<holes<<" hole leaves, "
        <<allwalks<<" directed leaves, "<<fail<<" unresolved depth leaves, "
        <<work.size()<<" unprocessed boxes; maximum unit-walk length "<<maxwalk
        <<"; enclosing radius squared <= "<<maxradius<<"/"<<64*I(N)*N<<"\n";
    for(int i=0;i<std::min<int>(10,unresolved.size());++i){
        const auto &a=unresolved[i];
        std::cout<<"unresolved point-box ["<<a.x<<","<<a.y<<"] / 2^"<<a.k
            <<" with "<<a.p.size()<<" candidate matchings; first id "<<a.p[0]<<"\n";
    }
    return fail!=0 || !work.empty();
}

