import {Link} from 'react-router-dom'
function AdopterData({data}) {

    return (
      <div>
        {data.length>0 ?<table>
      <thead>
        <tr>
          <th>Pet Name</th>
          <th>Pet Type</th>
          <th>Breed</th>
          <th>Adopter Name</th>
          <th>Email</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            <td>{row.petName}</td>
            <td>{row.petType}</td>
            <td>{row.breed}</td>
            <td>{row.fullName}</td>
            <td>{row.email}</td>
            <td>{row.phone}</td>
          </tr>
        ) )}
      </tbody>
    </table> : <p>No Data found</p>}
   <Link
  to="/"
  style={{
    textDecoration: "none", // remove underline
    display: "inline-block", // so width/height works
  }}
>
  <button
    type="button"
    style={{
      cursor: "pointer",
      padding: "10px 20px",
      border: "none",
      borderRadius: "8px",

    }}
  >
    Go back
  </button>
</Link>
      </div>
      
    )
  }


export default AdopterData