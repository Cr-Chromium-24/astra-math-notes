// Exact reflected-heptagon step arithmetic; basis (1,zeta,...,zeta^5) times (1,omega).
// Root order in each orbit: exponent of zeta a=0..6, of omega b=0..2, then sign +,-.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <random>
#include <set>
#include <string>
#include <tuple>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;
using V=array<int,12>;
using P=pair<int,int>;
V add(V a,const V& b){for(int i=0;i<12;++i)a[i]+=b[i];return a;}
V scale(int c,V a){for(auto &t:a)t*=c;return a;}
V mono(int a,int b=0){
  a=(a%7+7)%7; b=(b%3+3)%3; V c{};
  for(int i=0;i<6;++i)for(int j=0;j<2;++j)c[i+6*j]=(a==6?-1:int(a==i))*(b==2?-1:int(b==j));
  return c;
}
V mul(const V& a,const V& b){
  V s{}; for(int i=0;i<12;++i)if(a[i])for(int j=0;j<12;++j)if(b[j])
    s=add(s,scale(a[i]*b[j],mono(i%6+j%6,i/6+j/6)));
  return s;
}
V seven_inverse_D(int a){
  V p{};for(int j=0;j<7;++j)p=add(p,scale(j-6,mono(a*(2*j+1))));
  assert(mul(p,add(mono(a),scale(-1,mono(-a))))==scale(7,mono(0)));
  return p;
}
pair<V,V> seven_rotation(){
  const V a=seven_inverse_D(1),b=seven_inverse_D(4);
  const V d=add(mul(a,mono(0,1)),scale(-1,b)),
          e=add(b,scale(-1,mul(a,mono(0,2))));
  assert(mul(d,e)==scale(49,mono(0)));
  return {d,e};
}
vector<V> steps(int h){
  assert(h>=0 && h<=3);
  const auto [d,e]=seven_rotation();
  vector<V> s;
  for(int k=-h;k<=h;++k){
    V c=mono(0); for(int j=0;j<abs(k);++j)c=mul(c,k<0?e:d);
    for(int j=abs(k);j<h;++j)c=scale(7,c);
    for(int a=0;a<7;++a) for(int b=0;b<3;++b){
      V w=mul(c,mono(a,b));s.push_back(w);s.push_back(scale(-1,w));
    }
  }
  assert(set<V>(s.begin(),s.end()).size()==s.size());
  return s;
}
struct H { size_t operator()(const V& a) const{
  uint64_t x=0x7ca0b94b;for(int i:a)x=(x ^ static_cast<uint32_t>(i))*0x9e3779b185ebca87ULL + (x >> 31);return x; }};
int f(int x){ return (x%3+3)%3; }
int dot(const V&a, const V&b){int t=0;for(int i=0;i<12;++i)t+=a[i]*b[i]; return f(t);}
