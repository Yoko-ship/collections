import {useState, type FormEvent } from "react"

function CreateData() {
  
  const [success,setSuccess] = useState("")
  const [error,setError] = useState('')

  const formHandler = async(e:FormEvent<HTMLFormElement>) =>{
  e.preventDefault()
  const formData = new FormData(e.currentTarget)
  const name = formData.get("name")
  const rating = formData.get("rating")
  const category = formData.get("category")
  const image = formData.get("image")


  const informations = {name,rating,category,image}
  const response = await fetch("http://localhost:3000/data",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(informations)
  })
  const data = await response.json()
  console.log(data)
  if(data.success){
    setSuccess(data.success)
    setError("")
  }
  if(data.error){
    setError(data.error)
    setSuccess("")
  }

}

  
  return (
    <main className='collection-container'>
        <form onSubmit={formHandler}>
            <label>Имя</label>
            <input type='text' name="name" required/>
            <label>Оценка</label>
            <input type='number' name="rating" required max={10}/>
            <label>Категория</label>
            <select name="category">
                <option value='book'>Книга</option>
                <option value='movies'>Фильм/Сериал</option>
                <option value='games'>Игры</option>
            </select>
            <label>Ссылка на изображение</label>
            <input type="text" name="image" required/>
            <button>Создать</button>

            <div className="success-error">
              {success && <p className="success">{success}</p>}
              {error && <p className="error">{error}</p> }

            </div>
        </form>
    </main>
  )
}

export default CreateData