export default function Contact() {
  return (
    <section id="family" className="bg-[#fbf8f2] px-6 py-20 text-center text-[#762D40]">
      <p className="text-xs uppercase tracking-[0.3em] text-[#A7834C]">With the blessings of our families</p>
      <div className="mx-auto mt-8 grid max-w-4xl gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-cormorant text-3xl font-semibold">Groom's Parents</h2>
          <p className="mt-3 font-cormorant text-2xl">Kotha Sathish Kumar</p>
          <p className="font-cormorant text-2xl">Kotha Kanaka Maha Lakshmi</p>
        </div>
        <div>
          <h2 className="font-cormorant text-3xl font-semibold">Bride's Parents</h2>
          <p className="mt-3 font-cormorant text-2xl">Miriyala Srinivas Rao</p>
          <p className="font-cormorant text-2xl">Nagamani</p>
        </div>
      </div>
    </section>
  );
}
