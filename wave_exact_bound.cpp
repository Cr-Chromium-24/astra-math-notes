// Integer interval certificate for the wave lower bound. C++17; independent of libm rounding.
// sqrtl supplies a starting guess only; post-correction certifies every root as floor.
#include <algorithm>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <cstdio>
#include <vector>
using I=long long;using Z=__int128_t;
constexpr I P=1LL<<30;
constexpr I M=64, N=2048;
constexpr I TARGET_NUM=399, TARGET_DEN=100000000;
I floordiv(I n,I d){return n>=0?n/d:-((-n+d-1)/d);}
I root(I n){assert(n>=0); I r=(I)sqrtl((long double)n);while(r*r>n)--r;while((r+1)*(r+1)<=n)++r;return r;}
I flow(I v){return root(P*P-v*v);}
I fhi(I v){I q=flow(v);return q+(q*q!=P*P-v*v);}
struct T{I f,g,sl,sh;};std::vector<T> ts;I visits=0,leaves=0,maxdep=0;
void init(){
 Z smlo=0,smhi=0;
 for(I k=0;k<N;k++){I t0=P*k/(8*N),t1=P*(k+1)/(8*N);
 I f0=flow(P/2-t0),g0=flow(P/4+t0),g1=flow(P/4+t1);
 I sl=f0+g0,sh=fhi(P/2-t1)+fhi(P/4+t1);
 ts.push_back({f0,g1,sl,sh});smlo+=sl;smhi+=sh;}
 assert(smlo*1000>=1846*(Z)N*P && smhi*1000<=1848*(Z)N*P);
}
bool prove(I wl,I wh){
 Z mass=0; for(auto ti:ts){
 I lo=wl-ti.sh,hi=wh-ti.sl,d=std::max<I>(0,std::max(lo,-hi));if(!d)continue;
 I vs=0;
 for(I k=0;k<M;k++){
 I vp=(lo>=0?k:k+1),vq=(lo>=0?M-k-1:M-k);
 I x=ti.f+floordiv(lo*vp,2*M),y=ti.g+floordiv(lo*vq,2*M);
 assert(x>0&&x<P&&y>0&&y<P);
 I a=P*P/fhi(x),b=P*P/fhi(y);
 vs+=std::min(k*a,(M-k)*b)+std::min((k+1)*a,(M-k-1)*b);
 }
 mass+=(Z)d*d*vs/(2*M*M*P); // lower bound for P^2 D^2 times z-integral
 }
 return mass*113*TARGET_DEN>= (Z)TARGET_NUM*355*wh*P*N;
}
void cover(I l,I h,I dep){visits++;maxdep=std::max(maxdep,dep);if(prove(l,h)){leaves++;return;}if(h-l<=1){printf("failure %lld\n",l);exit(1);}I mid=(l+h)/2;cover(l,mid,dep+1);cover(mid,h,dep+1);}
int main(){init();cover((1835*P)/1000,(1860*P+999)/1000,0);printf("certified p >= %lld/%lld; N=%lld M=%lld width boxes tested=%lld terminal=%lld depth=%lld\n",TARGET_NUM,TARGET_DEN,N,M,visits,leaves,maxdep);}

