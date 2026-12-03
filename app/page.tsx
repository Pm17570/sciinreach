import Image from "next/image";
import Nav from "../component/navbar";

export default function Home() {
  return (
    <div className="flex flex-col items-start justify-start min-h-screen py-2 bg-gray-100">
      <Nav />
    </div>
    
  );
}
