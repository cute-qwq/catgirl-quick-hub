import{clearCookie,json}from'./_auth.mjs';export default async()=>json(200,{ok:true},{'Set-Cookie':clearCookie()});
