import { ScaleLoader } from 'react-spinners'

function Spinner() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#09090f]">
      <ScaleLoader color="#1196ad" height={70} width={8} radius={4} margin={4} />
    </div>
  )
}

export default Spinner