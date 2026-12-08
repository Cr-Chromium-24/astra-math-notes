// Independent ternary-first replay: binary constraints are affine linear;
// each seven-site check is direct recursive enumeration, not propagation.
#include "heptagon-character-arithmetic.hpp"
#include <fstream>
#include <map>

using Masks=array<unsigned,6>;
using Answer=pair<Masks,array<int,2>>;
int red6(int x){return (x%6+6)%6;}
unsigned invmask(unsigned x) {
    unsigned y=0;for(int k=0;k<6;++k)if(x>>k&1)y|=1U<<red6(-k);return y;
}
int ev6(const V& L,const V& u){
    int z=0;for(int j=0;j<12;++j)z+=L[j]*u[j];return red6(z);
}
map<array<unsigned,3>,bool> cached;
long long direct_nodes=0;
bool direct(array<unsigned,3> H) {
    if(auto j=cached.find(H);j!=cached.end())return j->second;
    unsigned F[7]={0,H[0],H[1],H[2],invmask(H[2]),invmask(H[1]),invmask(H[0])};
    int v[7]={0};
    auto go=[&](auto& go,int i)->bool{
        ++direct_nodes;
        if(i==7)return true;
        for(int a=0;a<6;++a){
            bool ok=true;
            for(int j=0;j<i;++j)if(F[i-j]>>red6(a-v[j])&1){ok=false;break;}
            if(ok){v[i]=a;if(go(go,i+1))return true;}
        }
        return false;
    };
    bool t=go(go,1);cached.emplace(H,t);return t;
}
int main(int argc,char** argv) {
    assert(argc==2);
    ifstream in(argv[1]);assert(in);
    map<V,Answer> rows;
    for(V L;in>>L[0];){
        for(int j=1;j<12;++j)in>>L[j];
        Answer a;
        for(unsigned &u:a.first)in>>u;
        for(int &r:a.second)in>>r;
        assert(in);
        int lead=0;while(lead<12&&L[lead]%3==0)++lead;
        assert(lead<12);
        if(L[lead]%3==2){
            for(int &a:L)a=red6(-a);
            for(unsigned &u:a.first)u=invmask(u);
        }
        assert(rows.emplace(L,a).second);
    }
    assert(rows.size()==4284);
    vector<V> inner=steps(1),outer=steps(2);
    vector<pair<int,V>> small;
    for(size_t i=0;i<inner.size();i+=2){
        V z=inner[i];int b=0;
        for(int t=0;t<12;++t)b|=(z[t]&1)<<t;
        small.emplace_back(b,z);
    }
    using Dig=array<int,6>;
    vector<Dig> D(729);
    vector<vector<int>> low(729,vector<int>(small.size())),high=low;
    for(int a=0;a<729;++a){
        int k=a;
        for(int j=0;j<6;++j){D[a][j]=k%3;k/=3;}
        for(int i=0;i<int(small.size());++i){
            int x=0,y=0;
            for(int j=0;j<6;++j){
                x+=D[a][j]*small[i].second[j];
                y+=D[a][j]*small[i].second[j+6];
            }
            low[a][i]=f(x);high[a][i]=f(y);
        }
    }
    long long total=0,line_ct=0,yes[2]={},good_both=0;
    map<pair<int,int>,int> bucket_hist;
    set<int> parity;
    // Ternary vectors normalized by their first nonzero coefficient.
    for(int a=0;a<729;++a)for(int b=0;b<729;++b){
        V T{};
        copy(D[a].begin(),D[a].end(),T.begin());
        copy(D[b].begin(),D[b].end(),T.begin()+6);
        int lead=0;while(lead<12&&!T[lead])++lead;
        if(lead==12||T[lead]!=1)continue;
        array<int,12> P{};
        bool valid=true;
        for(int i=0;i<int(small.size());++i)if((low[a][i]+high[b][i])%3==0){
            int r=small[i].first|4096; // parity must evaluate to 1
            while(r&4095){
                int p=31-__builtin_clz(r&4095);
                if(!P[p]){P[p]=r;break;}
                r^=P[p];
            }
            if(r==4096){valid=false;break;}
        }
        if(!valid)continue;
        ++line_ct;
        vector<int> free;
        for(int j=0;j<12;++j)if(!P[j])free.push_back(j);
        for(int q=0;q<(1<<free.size());++q){
            int m=0;
            for(int j=0;j<int(free.size());++j)m|=(q>>j&1)<<free[j];
            for(int j=0;j<12;++j)if(P[j]){
                assert(!(m>>j&1));
                m|=((P[j]>>12)^__builtin_parity((P[j]&4095)&m))<<j;
            }
            V L=T;
            for(int j=0;j<12;++j)if((L[j]&1)!=(m>>j&1))L[j]+=3;
            for(const V& w:inner)assert(ev6(L,w));
            auto row=rows.find(L);assert(row!=rows.end());
            Masks F{};
            const int residue[2][3]={{1,2,4},{1,4,2}};
            for(int i=0;i<2;++i)for(int j=0;j<42;++j){
                // Root ζ maps to 1 and ω to 2 or 4 at the two primes
                // above 7. The representative δ^{±2} sets the axis scale.
                int h=residue[i][(j/2)%3];
                if(j&1)h=7-h;
                if(h<=3)F[i*3+h-1]|=1U<<ev6(L,outer[42*4*i+j]);
            }
            assert(F==row->second.first);
            int kk[2]={},sol[2]={};
            for(int i=0;i<2;++i){
                array<unsigned,3> H;
                for(int h=0;h<3;++h){
                    H[h]=F[i*3+h];
                    unsigned u=H[h];if(((u&7)|(u>>3))==7)++kk[i];
                }
                assert(kk[i]>0);
                sol[i]=direct(H);
                assert(sol[i]==row->second.second[i]);
                yes[i]+=sol[i];
            }
            ++bucket_hist[{kk[0],kk[1]}];good_both+=(sol[0]&&sol[1]);
            ++total;parity.insert(m);rows.erase(row);
        }
    }
    assert(rows.empty()&&total==4284&&line_ct==2268&&parity.size()==1260);
    assert(yes[0]==504&&yes[1]==504&&good_both==0);
    cout<<"Independent replay: "<<total<<" normalized characters from "<<line_ct<<" ternary lines and "
        <<parity.size()<<" parity forms; neither both-axis solution nor ternary-flexible axis.\n";
    cout<<"Each axis solves for "<<yes[0]<<","<<yes[1]<<"; "
        <<cached.size()<<" seven-site inputs, "<<direct_nodes<<" direct nodes.\n";
    cout<<"Number of full-ternary bundles on each axis:";
    for(const auto &[k,v]:bucket_hist)cout<<" ("<<k.first<<","<<k.second<<"):"<<v;
    cout<<"\n";
}
