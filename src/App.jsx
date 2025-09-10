import { useState } from "react";
import Form from "./Components/Form";
import Table from "./Components/Table";

function App() {
  
  const {formData, setFormData} = useState ({
      name: "",
      email: ""
    });
  return (
    <div className="p-6 mx-auto">
      <Form />
      <Table />
    </div>
  )
}

export default App
