import{isAdmin,json}from'./_auth.mjs';export default async e=>json(200,{loggedIn:isAdmin(e)});
