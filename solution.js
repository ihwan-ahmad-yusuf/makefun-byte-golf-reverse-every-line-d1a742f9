const fs=require("fs");
module.exports=x=>x?x.split("\n").map(s=>[...s].reverse().join("")).join("\n")+(x.endsWith("\n")?"":"\n"):"";
