// Exact search/verification pilot for two staggered three-triple rectangular layers.
// Width 3/5 in x, both periods 9/5, independent heights in a closed interval.
// g++ -O2 -std=c++17 verify_rectangular_partial_double.cpp -o /tmp/rect2
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>

using I=std::int64_t;
using V=std::array<I,2>;
using Match=std::array<int,7>;
constexpr I U=10000;
I imod(I p,I t){p%=t;return p<0?p+t:p;}
int mod(I p,int t){return int(imod(p,t));}
struct Box{int i,j,k;std::vector<int> perm;};
struct TileRange{I lo,hi;};
struct Result{bool gap=false;int maxwalk=0;std::vector<int> fail;};
struct Grid{
    int N,L;TileRange oldh,newh;I inset;
    std::vector<Match> F;
    std::vector<int> old;
    std::vector<std::array<int,12>> E;
    std::vector<V> point;
    Grid(int n,TileRange a,TileRange b,I eta):N(n),L(9*n/5),oldh(a),newh(b),inset(eta){
        assert(n%5==0&&n>=5&&n<=160 && a.lo<=a.hi && b.lo<=b.hi);
        assert(a.lo>=U/3&&b.lo>=U/3&&a.hi<=4*U/5&&b.hi<=4*U/5);
        assert(0<=eta && eta<=U/20);
        Match p{0,1,2,3,4,5,6};
        do{F.push_back(p);}while(std::next_permutation(p.begin()+1,p.end()));
        const int c=3*N/5,d=4*N/5;
        const std::array<V,12> S={{{N,0},{-N,0},{0,N},{0,-N},
            {c,d},{c,-d},{-c,d},{-c,-d},{d,c},{d,-c},{-d,c},{-d,-c}}};
        for(const auto& x:S) assert(x[0]*x[0]+x[1]*x[1]==I(N)*N);
        for(int i=0;i<L;++i)for(int j=0;j<L;++j){
            point.push_back({i,j});old.push_back(status({i,j},N,0,oldh));
            std::array<int,12> e{};
            for(int k=0;k<12;++k)e[k]=mod(i+S[k][0],L)*L+mod(j+S[k][1],L);
            E.push_back(e);
        }
    }
    // Coordinates q/n, half-width radius/n in both Cartesian variables.
    // 5|n; no rational rounding, and every returned hue is uniform on the
    // entire closed position rectangle and the entire closed height interval.
    int status(V q,I n,I radius,TileRange h)const{
        assert(n%5==0);
        const I P=9*n/5, W=3*n/5;
        const I x=imod(q[0],P), y=imod(q[1],P);
        const I dl=radius*U+inset*n, ys=y*U, XP=x*U;
        if(ys-dl>2*h.hi*n && ys+dl<P*U) return 0;
        int b=-1;
        if(ys-dl>0 && ys+dl<h.lo*n) b=0;
        if(ys-dl>h.hi*n && ys+dl<2*h.lo*n) b=1;
        if(b<0)return -1;
        const int a=x/W;
        if(XP-dl>I(a)*W*U && XP+dl<I(a+1)*W*U) return 1+a+3*b;
        return -1;
    }
    Result box(int i,int j,int k,const std::vector<int>& ids)const{
        const I phase=I(1)<<(k+1),den=N*phase;
        // Phase is (9/5)(2i+1,2j+1)/phase; halfwidth (9/5)/phase.
        const V t{(9*N/5)*(2*i+1),(9*N/5)*(2*j+1)};
        std::vector<int> b(old.size(),-1),starts;
        Result out;
        for(std::size_t v=0;v<old.size();++v)if(old[v]>=0){
            const V p={point[v][0]*phase-t[0],point[v][1]*phase-t[1]};
            b[v]=status(p,den,9*N/5,newh);
            if(b[v]==0){
                if(old[v]==0){out.gap=true;return out;}
                starts.push_back(v);
            }
        }
        bool direct[7][7]={};
        for(const int a:starts)for(const int z:E[a])if(old[z]==0&&b[z]>0)direct[old[a]][b[z]]=true;
        std::vector<int> seen(old.size(),-1),dist(old.size()),q;
        for(const int u:ids){
            const auto& f=F[u]; bool ok=false;
            for(int k=1;k<7;++k)ok|=direct[k][f[k]];
            if(ok){out.maxwalk=std::max(out.maxwalk,1);continue;}
            q=starts;for(const int a:q){seen[a]=u;dist[a]=0;}
            for(std::size_t k=0;k<q.size()&&!ok;++k){
                const int a=q[k];
                for(const int z:E[a])if(b[z]==f[old[a]]&&seen[z]!=u){
                    if(!old[z]){ok=true;out.maxwalk=std::max(out.maxwalk,dist[a]+1);break;}
                    assert(old[z]>0 && b[z]>0);
                    seen[z]=u;dist[z]=dist[a]+1;q.push_back(z);
                }
            }
            if(!ok)out.fail.push_back(u);
        }
        return out;
    }
};
int main(int argc,char**argv){
    auto get=[&](int j,int d){return argc>j?std::atoi(argv[j]):d;};
    int n=get(1,20),depth=get(2,7),cap=get(3,3000),lo=get(4,8000),hi=get(5,8000),inset=get(6,0);
    assert(0<=depth&&depth<=24 && cap>0);
    const Grid G(n,{lo,hi},{lo,hi},inset);
    std::vector<int> ids(G.F.size());for(int u=0;u<int(ids.size());++u)ids[u]=u;
    std::vector<Box> work{{0,0,0,ids}};
    int used=0,holes=0,paths=0,unresolved=0,maxwalk=0;
    while(!work.empty()&&used<cap){
        Box v=std::move(work.back());work.pop_back();++used;
        const auto R=G.box(v.i,v.j,v.k,v.perm);maxwalk=std::max(maxwalk,R.maxwalk);
        if(R.gap){++holes;continue;}
        if(R.fail.empty()){++paths;continue;}
        if(v.k>=depth){
            if(unresolved<8){
                std::cout<<"gap-unknown phase ("<<v.i<<","<<v.j<<")/2^"<<v.k
                    <<" candidate matchings "<<R.fail.size()<<"; example #"<<R.fail[0]<<"\n";
            }
            ++unresolved;continue;
        }
        for(int i=1;i>=0;--i)for(int j=1;j>=0;--j)
            work.push_back({2*v.i+i,2*v.j+j,v.k+1,R.fail});
    }
    std::cout<<"grid "<<n<<" heights "<<lo<<":"<<hi<<" inset "<<inset<<" (denom "<<U
        <<"): "<<used<<" boxes, "<<holes<<" joint-hole leaves, "<<paths<<" directed leaves, "
        <<unresolved<<" unresolved leaves, "<<work.size()<<" unprocessed; max walk "<<maxwalk<<"\n";
    return unresolved||!work.empty();
}

