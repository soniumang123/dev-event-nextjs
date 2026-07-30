import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Event from "@/database/event.model";
import {v2 as cloudinary} from 'cloudinary';


export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const formdata = await req.formData();

    let event;

    try {
      event = Object.fromEntries(formdata.entries());
    } catch (e) {
      return NextResponse.json(
        { message: "Invalid JSON data format" },
        { status: 400 },
      );
    }

    const file = formdata.get("image") as File;

    if (!file) {
      return NextResponse.json(
        { message: "Image file is required" },
        { status: 400 },
      );
    }

    let tags = JSON.parse(formdata.get('tags') as string);
    let agenda = JSON.parse(formdata.get('agenda') as string);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise((resolve,reject) =>{
        cloudinary.uploader.upload_stream({resource_type:'image',folder :'DevEvent'},(error,results) =>{
            if(error) return reject(error);
            resolve(results);
        }).end(buffer);
    });
    event.image = (uploadResult as {secure_url : string}).secure_url;

    const createEvent = await Event.create({
      ...event,
      tags:tags,
      agenda:agenda,
    });

    return NextResponse.json(
      { message: "Event Create Successfully", event: createEvent },
      { status: 201 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        message: "Event creation Failed",
        error: e instanceof Error ? e.message : "Unknown",
      },
      { status: 500 },
    );
  }
}
export async function GET() {
  try{
    await connectDB();

    const event = await Event.find().sort({createdAt: -1});

    return NextResponse.json({message: 'Event fetched successfully', event}, {status: 200})

  }catch(e){
    return NextResponse.json({message :'Event Fetching Failed', error : e},{status:500});
  }
}



