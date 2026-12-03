import Image from "next/image";

export default function Nav() {
  return (
    <header className="flex items-center justify-between w-full bg-white p-4 shadow-md">
        <Image src="/notlogo.jpeg" alt="Logo" width={1000} height={4000} className="h-20 w-auto"/>
        <nav className="flex items-start justify-flex w-full bg-white p-4">
        <button className="text-blue-900 font-bold py-2 px-4 rounded"><a href="#">หน้าหลัก</a></button>
        <button className="text-blue-900 font-bold py-2 px-4 rounded"><a href="#">ไม่ใช่หน้าหลัก</a></button>
        <button className="text-blue-900 font-bold py-2 px-4 rounded"><a href="#">ไม่ใช่หน้าหลักเหมือนกัน</a></button>
      </nav>
    </header>
  );
}
