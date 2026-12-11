import {method,requireUser,send} from "../_lib/http.js";
import {finishWork} from "../_lib/finish-work.js";
export default async function handler(req,res){if(!method(req,res,["POST"]))return;const ctx=await requireUser(req,res);if(!ctx)return;try{return send(res,200,{ok:true,...await finishWork(ctx)});}catch(e){return send(res,400,{error:e.message||"No se pudo finalizar la jornada."});}}
