const fs=require("node:fs"),path=require("node:path"),zlib=require("node:zlib");
const {verifyI124}=require("./plane6-i124-exact.js");
const data=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(__dirname,"plane6-i124-proof.json.gz"))));
const result=verifyI124(data.tree64,data.tree128);console.log(JSON.stringify({PASS:true,...result}));
