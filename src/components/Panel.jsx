export default function Panel({ children }) {
  return (
    <div className="
      w-full h-full
      rounded-3xl
      bg-[#130E1A]
      p-8
      flex flex-col
      justify-center
      border border-purple-500/10
    ">
      {children}
    </div>
  )
}