import ErrorBoundary from "./ErrorClass"
const Header = ({message}) => {

  return (
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
    <div style={{
      backgroundColor:"#ebce8980",
      display:"flex",
      justifyContent:"center",
      alignContent:"center"

          }}>
      <h2 style={{
            padding:"16px",
            fontWeight: "600",
            fontSize:"22px",
               opacity: 1
          
      }}>{message}</h2>
    </div>
    </ErrorBoundary>
  )
}

export default Header