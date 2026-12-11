"use client";

import Image from "next/image";
import Nav from "../component/navbar";
import { useState } from "react";

export default function Home() {
  return (
    <div className="flex flex-col items-start min-h-screen">
      <Nav/>
      <div className="flex flex-col md:flex-row w-full flex-1 justify-stretch items-start px-20 py-0 bg-amber-50">
        <div className="flex flex-col items-start justify-center w-full h-96 bg-amber-50 m-8">
          <h1 className="text-xl font-weight-600 text-gray-700 items-center text-left mt-10">
            สร้างเครื่องมือ และเรียนรู้การทดลอง
          </h1>
          <input  placeholder="ค้นหาการทดลอง" className="w-full p-2 mt-8 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white" />
        </div>
      </div>
    </div>
  );
}
