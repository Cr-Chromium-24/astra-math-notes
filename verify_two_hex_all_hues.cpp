// Independent exact replay for the two-layer same-chirality maximal-hex atlas.
// g++ -O2 -std=c++17 verify_two_hex_all_hues.cpp -o /tmp/twohex && /tmp/twohex
// No input. All arithmetic is bounded signed integer. Optional argv[1] is a
// normalized tile inset in millionths; the recorded theorem uses 2000.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <limits>
#include <vector>

using I = std::int64_t;
using T = std::array<I,3>;
using Ax = std::array<int,2>;
using Interval = std::array<I,2>;
using B = std::array<Interval,3>;
using Perm = std::array<int,7>;
constexpr I U = 1000000;
constexpr Ax C[7] = {{0,0},{1,0},{-1,1},{0,1},{0,-1},{1,-1},{-1,0}};
constexpr Interval H = {154700,154701};   // 1/s - 1, s=sqrt(3)/2
constexpr Interval K60 = {263762,263763}; // (sqrt(21)-3)/6
constexpr Interval K120 = {100925,100926};// (sqrt(13)-3)/6

constexpr int mod(int a){return (a%7+7)%7;}
constexpr int hue(Ax a){return mod(a[0]+3*a[1]);}
constexpr T normals(Ax a){return {2*a[0]+a[1],a[0]+2*a[1],a[1]-a[0]};}
constexpr int sq(Ax a){return a[0]*a[0]+a[0]*a[1]+a[1]*a[1];}
constexpr I pw2(I s){return s*s;}
static_assert(pw2(3*(U+H[0]))<12*pw2(U) && 12*pw2(U)<pw2(3*(U+H[1])));
static_assert(pw2(6*K60[0]+3*U)<21*pw2(U) && 21*pw2(U)<pw2(6*K60[1]+3*U));
static_assert(pw2(6*K120[0]+3*U)<13*pw2(U) && 13*pw2(U)<pw2(6*K120[1]+3*U));

B times(const T& x, Interval h){
    B z{};
    for(int j=0;j<3;++j) {
        z[j]={x[j]*h[0],x[j]*h[1]};
        if(z[j][0]>z[j][1]) std::swap(z[j][0],z[j][1]);
    }
    return z;
}
T cross_values(int i,int j,I x,I y){
    assert(i<j);
    if(i==0 && j==1) return {x,y,y-x};
    if(i==0 && j==2) return {x,x+y,y};
    return {x-y,x,y};
}
std::vector<B> excursions(int first,int second){
    const auto d=C[first], e=C[second];
    Ax w={d[0]-e[0],d[1]-e[1]};
    switch(sq(w)){
        case 0: {
            T v={-d[1],d[0],d[0]+d[1]};
            return {times(v,{U,U}),times(v,{-U,-U})};
        }
        case 1: return {times(normals(w),K60)};
        case 3: return {times(normals(w),K120)};
        case 4: return {times(normals(d),H)};
    }
    assert(false); return {};
}
// Intersect the six rational halfplanes A and enumerate their exact vertices.
bool difference_strip_widths(B A,T &W){
    std::vector<T> P;
    for(int i=0;i<3;++i) {
        if(A[i][0]>=A[i][1]) return false;
        for(int j=i+1;j<3;++j){
            for(I x:A[i]) for(I y:A[j]){
                T p=cross_values(i,j,x,y);
                bool in=true;
                for(int k=0;k<3;++k) if(p[k]<A[k][0] || p[k]>A[k][1]) in=false;
                if(in) P.push_back(p);
            }
        }
    }
    if(P.size()<3) return false;
    // Confirm A really has interior, instead of merely nonzero projected lengths.
    bool inside=false;
    for(const auto&q:P) for(const auto&r:P) {
        const auto p=P.front();
        inside |= (q[0]-p[0])*(r[1]-p[1]) != (q[1]-p[1])*(r[0]-p[0]);
    }
    if(!inside) return false;
    for(int j=0;j<3;++j){
        I a=P[0][j],b=a;
        for(const auto& p:P){a=std::min(a,p[j]); b=std::max(b,p[j]);}
        W[j]=b-a;
    }
    return true;
}
struct State{
    B current{};
    T minimum{},maximum{};
};
State step(State a,const B& b,bool keep){
    for(int k=0;k<3;++k){
        const I lo=a.current[k][0]+b[k][0], hi=a.current[k][1]+b[k][1];
        a.minimum[k]=std::min(a.minimum[k],lo);
        a.maximum[k]=std::max(a.maximum[k],hi);
        if(keep) a.current[k]={lo,hi};
    }
    return a;
}
bool dominates(const T& p,const T& q){
    return p[0]>=q[0] && p[1]>=q[1] && p[2]>=q[2];
}
void visit(const std::vector<int>& seq,std::size_t j,State a,I R,
           bool allow_pairs,std::vector<T>& out){
    if(j==seq.size()){
        B A{};
        for(int k=0;k<3;++k) A[k]={-R-a.minimum[k],R-a.maximum[k]};
        T widths{};
        if(!difference_strip_widths(A,widths)) return;
        for(const auto& w:out) if(dominates(w,widths)) return;
        out.erase(std::remove_if(out.begin(),out.end(),
            [&](const T& w){return dominates(widths,w);}),out.end());
        out.push_back(widths); return;
    }
    visit(seq,j+1,step(a,times(normals(C[seq[j]]),H),true),R,allow_pairs,out);
    if(allow_pairs && j+1<seq.size())
        for(const auto &b:excursions(seq[j],seq[j+1]))
            visit(seq,j+2,step(a,b,false),R,allow_pairs,out);
}
using Atlas=std::array<std::vector<T>,7>;
Atlas atlas(const Perm& match,bool allow_pairs,I R){
    Atlas W; W[0].push_back({2*R,2*R,2*R});
    for(int k=1;k<7;++k){
        std::vector<int> seq;
        bool seen[7]={};
        for(int a=k;a!=0;){
            assert(!seen[a]); seen[a]=true;
            const auto b=mod(match[a]+k), d=mod(b-a);
            assert(d && hue(C[d])==d);
            seq.push_back(d); a=b;
        }
        visit(seq,0,State{},R,allow_pairs,W[k]);
    }
    return W;
}
bool covered(const Atlas& W,int r,T& first_bad){
    struct Strip{T lo,hi;};
    std::vector<Strip> boxes;
    std::array<std::vector<I>,3> lines;
    for(int i=0;i<3;++i) lines[i]={-U,U};
    for(int i=0;i<7;++i){
        auto center=normals(C[i]);
        for(const auto& widths:W[mod(r+i)]){
            Strip S; bool hits=true;
            for(int j=0;j<3;++j){
                S.lo[j]=U*center[j]-widths[j]; S.hi[j]=U*center[j]+widths[j];
                if(S.lo[j]>=U || S.hi[j]<=-U) hits=false;
            }
            if(!hits) continue;
            boxes.push_back(S);
            for(int j=0;j<3;++j){
                if(-U<S.lo[j] && S.lo[j]<U) lines[j].push_back(S.lo[j]);
                if(-U<S.hi[j] && S.hi[j]<U) lines[j].push_back(S.hi[j]);
            }
        }
    }
    for(auto& q:lines){
        std::sort(q.begin(),q.end());
        q.erase(std::unique(q.begin(),q.end()),q.end());
    }
    // Each open witness status is constant on each arrangement face.
    // Every face within P has a vertex in its closure, so covering all vertices suffices.
    for(int i=0;i<3;++i)for(int j=i+1;j<3;++j)for(I x:lines[i])for(I y:lines[j]){
        const T q=cross_values(i,j,x,y);
        if(q[0]<-U || q[0]>U || q[1]<-U || q[1]>U || q[2]<-U || q[2]>U) continue;
        bool ok=false;
        for(const auto &S:boxes)
            if(S.lo[0]<q[0] && q[0]<S.hi[0] &&
               S.lo[1]<q[1] && q[1]<S.hi[1] &&
               S.lo[2]<q[2] && q[2]<S.hi[2]){
                ok=true;break;
            }
        if(!ok){first_bad=q;return false;}
    }
    return true;
}
bool full(const Atlas& W){
    T first_bad{};
    for(int r=0;r<7;++r) if(!covered(W,r,first_bad)) return false;
    return true;
}
int main(int argc,char** argv){
    const I eta=argc>1?std::atoll(argv[1]):2000;
    assert(0<=eta && eta<U);
    for(int i=0;i<7;++i){assert(hue(C[i])==i);assert(sq(C[i])==(i?1:0));}
    const Perm ident={0,1,2,3,4,5,6};
    Perm match=ident;
    int all=0,straight=0,modules=0,nonidentity_gap=0;
    do{
        ++all;
        straight+=full(atlas(match,false,U));
        if(full(atlas(match,true,U-eta))) ++modules;
        else if(match!=ident){
            if(nonidentity_gap==0){
                std::cout<<"first surviving nonidentity permutation:";
                for(int m:match)std::cout<<" "<<m;
                std::cout<<"\n";
            }
            ++nonidentity_gap;
        }
    }while(std::next_permutation(match.begin()+1,match.end()));
    assert(all==720);
    std::cout << all << " permutations; straight conservative full cover " << straight
        << "; pair-module full cover " << modules
        << " at normalized inset " << eta << "/" << U << "\n";
    std::cout << "Nonidentity permutations not certified: " << nonidentity_gap
        << " (identity uses the exact seam proof)\n";
    return nonidentity_gap>0;
}

