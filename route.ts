import {NextResponse} from "next/server"; import {requireRole} from "@/lib/auth"; import {db} from "@/lib/db";
export async function GET(){const u=await requireRole(["ADMIN","TEACHER","STUDENT"]);return NextResponse.json(await db.fileAsset.findMany({where:u.role==="STUDENT"?{subject:{grades:{some:{studentId:u.id}}}}:{},orderBy:{createdAt:"desc"}}));}
