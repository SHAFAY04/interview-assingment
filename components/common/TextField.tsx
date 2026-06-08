
export default function TextField({val,placeholder,onTextChange,onChangeErrorReset,classname}:{val?:string,placeholder?:string,onTextChange:(Text:string)=>void,onChangeErrorReset?:(text:string|null)=>void,classname?:string}) {

    return (
      <input type="text" 
      placeholder={placeholder}
      onChange={(e)=>{
        onTextChange(e.target.value);
        onChangeErrorReset?onChangeErrorReset(null):null
        }} 
         id="text" 
         className={`p-3 shadow-xl rounded-md bg-[var(--color-textFieldBg)] border-1 border-[var(--color-borders)] ${classname}`} />
    )
  }
  