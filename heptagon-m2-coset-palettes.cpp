// Complete exact enumeration of M2 proper palettes with a shared additive
// six-character on every M1 coset, allowing arbitrary palette permutations.
#include "heptagon-character-arithmetic.hpp"
#include <fstream>
#include <functional>
#include <map>
#include <numeric>

int m6(int a){return (a%6+6)%6;}
int eval6(const V& a,const V& b){
    int x=0;for(int i=0;i<12;++i)x+=a[i]*b[i];
    return m6(x);
}
int m7(int a){return (a%7+7)%7;}
int res7(const V& a,int w){
    int r=0;for(int i=0;i<6;++i)r+=a[i]+w*a[i+6];
    return m7(r);
}
int inv7(int a){for(int b=1;b<7;++b)if(a*b%7==1)return b;abort();}

struct Outer {
    V s;
    int axis,h;
};
vector<Outer> classify(const vector<V>& S2) {
    V pi=add(mono(0),scale(-1,mono(1)));
    V pi2=mul(pi,pi);
    vector<V> E;
    vector<Outer> out;
    for(const V &s:S2){
        V a=mul(pi2,s);
        for(int &x:a){assert(x%49==0);x/=49;}
        E.push_back(a);
    }
    // δ has value +1 at the prime with ω=2 and -1 with ω=4.
    // Use δ^{-2}, δ^2 as generators for the two additive residue axes.
    const int invs[2]={inv7(res7(E[0],2)),inv7(res7(E[4*42],4))};
    int cnt[2][7]={};
    for(int i=0;i<int(S2.size());++i){
        int k=i/42-2;
        int a=m7(invs[0]*res7(E[i],2)),b=m7(invs[1]*res7(E[i],4));
        if(abs(k)<2)assert(a==0&&b==0);
        else{
            assert(k==-2?(a!=0&&b==0):(b!=0&&a==0));
            int axis=k==-2?0:1,h=axis==0?a:b;
            ++cnt[axis][h];out.push_back({S2[i],axis,h});
        }
    }
    assert(out.size()==84);
    for(int a=0;a<2;++a)for(int h=1;h<7;++h)assert(cnt[a][h]==7);
    return out;
}

using Key=array<unsigned,7>;
struct AxisAnswer {
    bool fit;
    array<int,7> g;
};
struct AxisSearch {
    map<Key,AxisAnswer> cached;
    long long branches=0;
    AxisAnswer solve(const Key& forb) {
        auto it=cached.find(forb);
        if(it!=cached.end())return it->second;
        for(int d=1;d<7;++d)for(int c=0;c<6;++c)
            assert(((forb[d]>>c)&1)==((forb[7-d]>>m6(-c))&1));
        AxisAnswer ans{};
        if(all_of(forb.begin()+1,forb.end(),[](unsigned a){return (a&1)!=0;})){
            // Every two sites would require different values but 7>6.
            cached.emplace(forb,ans);return ans;
        }
        unsigned allow[7][6]={};
        for(int h=1;h<7;++h)for(int c=0;c<6;++c)for(int delta=0;delta<6;++delta)
            if(!(forb[h]>>delta&1))allow[h][c]|=1U<<m6(c+delta);
        array<unsigned,7> D; D.fill(63); D[0]=1;
        auto fix=[&](array<unsigned,7>& d,int r){
            vector<int> Q{r};
            for(size_t i=0;i<Q.size();++i){
                int x=Q[i],c=__builtin_ctz(d[x]);
                for(int h=1;h<7;++h){
                    int y=(x+h)%7;
                    unsigned w=d[y]&allow[h][c];
                    if(w==d[y])continue;
                    if(!w)return false;
                    d[y]=w;if(!(w&(w-1)))Q.push_back(y);
                }
            }
            return true;
        };
        auto rec=[&](auto& rec,array<unsigned,7> d)->bool {
            ++branches;
            int x=-1;
            for(int i=0;i<7;++i)if(d[i]&(d[i]-1))
                if(x<0||__builtin_popcount(d[i])<__builtin_popcount(d[x]))x=i;
            if(x<0){
                for(int j=0;j<7;++j)ans.g[j]=__builtin_ctz(d[j]);
                return true;
            }
            for(int c=0;c<6;++c)if(d[x]>>c&1){
                auto e=d;e[x]=1U<<c;
                if(fix(e,x)&&rec(rec,e))return true;
            }
            return false;
        };
        ans.fit=fix(D,0)&&rec(rec,D);
        if(ans.fit)for(int i=0;i<7;++i)for(int j=1;j<7;++j)
            assert(!(forb[j]>>m6(ans.g[(i+j)%7]-ans.g[i])&1));
        cached.emplace(forb,ans);
        return ans;
    }
};

// For a fixed parity character, write every zero-parity step in a basis
// of actual zero-parity steps over F3. Their evaluations are signs ±1,
// not arbitrary ternary values. Free coordinates outside that span are
// enumerated independently.
template<class Callback> void all_forms(const vector<V>& samples,Callback& use){
    vector<int> piv;
    vector<V> rows,express;
    vector<set<V>> dep(12);
    int n=0;
    for(const V &w:samples){
        V z=w,c{};
        for(int i=0;i<n;++i){
            int a=f(z[piv[i]]*rows[i][piv[i]]);
            for(int j=0;j<12;++j){ z[j]=f(z[j]-a*rows[i][j]);c[j]=f(c[j]+a*express[i][j]);}
        }
        int p=0;while(p<12&&!f(z[p]))++p;
        if(p<12){
            piv.push_back(p);rows.push_back(z);
            V a{};for(int j=0;j<n;++j)a[j]=f(-c[j]);a[n]=1;
            express.push_back(a);++n;
        }else{
            int j=n-1;while(j>=0&&!c[j])--j;
            if(j<0)return; // zero vector, no allowable ternary evaluation
            if(c[j]==2)for(int &t:c)t=f(-t);
            dep[j].insert(c);
        }
    }
    assert(n>0); // mod 2 alone cannot properly colour an equilateral triangle
    vector<int> spare;
    for(int j=0;j<12;++j)if(find(piv.begin(),piv.end(),j)==piv.end())spare.push_back(j);
    V signs{},L{};
    auto free=[&](auto& free,int i){
        if(i==int(spare.size())){
            for(int j=n-1;j>=0;--j){
                L[piv[j]]=0;
                L[piv[j]]=f((dot(express[j],signs)-dot(rows[j],L))*rows[j][piv[j]]);
            }
            for(const V& w:samples)assert(dot(w,L));
            use(L,n);return;
        }
        for(int z=0;z<3;++z){L[spare[i]]=z;free(free,i+1);}
    };
    auto rec=[&](auto& rec,int j)->void {
        if(j==n){free(free,0);return;}
        for(int s=1;s<=(j==0?1:2);++s){ // global L -> -L
            signs[j]=s;
            bool ok=true;
            for(const V &v:dep[j])if(!dot(v,signs)){ok=false;break;}
            if(ok)rec(rec,j+1);
        }
    };
    rec(rec,0);
}
int main(int argc,char** argv){
    assert(argc==2);
    vector<V> S1=steps(1),S2=steps(2);
    auto Out=classify(S2);
    vector<pair<int,V>> T;
    for(int i=0;i<int(S1.size());i+=2){
        V w=S1[i];int b=0;
        for(int j=0;j<12;++j){b|=(w[j]&1)<<j;w[j]=f(w[j]);}
        T.emplace_back(b,w);
    }
    AxisSearch A;
    long long parity=0,forms=0,yes[2]={},both=0,terminal[3]={};
    long long rank[13]={};
    ofstream out(argv[1]);
    ofstream catalogue(string(argv[1])+".classes");
    for(int m=0;m<4096;++m){
        vector<V> W;
        for(const auto &[v,w]:T)if(!__builtin_parity(m&v))W.push_back(w);
        bool saw=false;
        auto use=[&](V L,int r) {
            ++forms;++rank[r];if(!saw){++parity;saw=true;}
            for(int j=0;j<12;++j)if(((m>>j)&1)!=(L[j]&1))L[j]+=3;
            for(const V &u:S1)assert(eval6(L,u));
            assert(gcd(6,accumulate(L.begin(),L.end(),6,[](int a,int b){return gcd(a,b);}))==1);
            array<Key,2> F{};
            for(const auto &u:Out)F[u.axis][u.h]|=1U<<eval6(L,u.s);
            array<AxisAnswer,2> sol;
            for(int i=0;i<2;++i){sol[i]=A.solve(F[i]);yes[i]+=sol[i].fit;}
            for(int a:L)catalogue<<a<<" ";
            for(int i=0;i<2;++i)for(int h=1;h<=3;++h)catalogue<<F[i][h]<<" ";
            catalogue<<sol[0].fit<<" "<<sol[1].fit<<"\n";
            if(!sol[0].fit||!sol[1].fit)return;
            ++both;
            bool t=eval6(L,scale(2,mono(0)))==0;
            bool u=eval6(L,add(mono(0),scale(2,mono(0,1))))==0;
            terminal[0]+=t;terminal[1]+=u;terminal[2]+=t&&u;
            out<<"L ";for(int x:L)out<<x<<" ";
            out<<"g_minus ";for(int x:sol[0].g)out<<x<<" ";
            out<<"g_plus ";for(int x:sol[1].g)out<<x<<" ";
            out<<"merge_2 "<<t<<" merge_sqrt3 "<<u<<"\n";
        };
        all_forms(W,use);
    }
    assert(parity==1260);
    cout<<"extendible parity forms "<<parity<<" normalized six-characters "<<forms<<"\n";
    cout<<"span ranks:";for(int j=0;j<13;++j)if(rank[j])cout<<" "<<j<<":"<<rank[j];
    cout<<"\naxis_solvable "<<yes[0]<<" "<<yes[1]
        <<" both "<<both<<" merge_2 "<<terminal[0]<<" merge_sqrt3 "<<terminal[1]
        <<" merge_both "<<terminal[2]<<"\n";
    cout<<"exact cached 7-site CSPs "<<A.cached.size()<<" branch nodes "<<A.branches<<"\n";
}
