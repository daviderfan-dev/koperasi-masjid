import { info } from "@/data/koperasiData";

export default function Footer() {
  return (
    <footer className="bg-hijau text-white">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <p className="font-bold">{info.nama}</p>
        <p>{info.alamat}</p>
        <p>{info.jam}</p>
      </div>
    </footer>
  );
}
