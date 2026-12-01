

const Button = ({btnText,className}) => {
  return (
      <button className={`bg-[#22C55E] text-white  text-[16px] font-bold py-4 px-5 rounded-xl m-2.5 uppercase ${className}`}>{btnText}</button>
  )
}

export default Button