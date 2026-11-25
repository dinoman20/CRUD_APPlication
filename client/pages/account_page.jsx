

//const actype = "User"
export default function Account() {
    /*if(actype == "User"){
        return(
            <h1> User </h1>
        )
    }
    else if(actype == "Industry")(
        return(
            <h1> Industry </h1>
        )
    )*/
   return(
        <>
            <form class = "login-page">
                <fieldset>
                    <h1> Create Account </h1>
                    <div class = "form-allign">
                        <label for="name">Username: </label>
                        <input type="name" name="Username" id="user"  />
                    </div>
                    <div class="form-allign">
                        <label for="password">Password: </label>
                        <input type="password" id="pass" name="password"   />
                    </div>
                    <div class="button-allign">
                        <input className="styled" type="button" value="Create Account " />

  
                    </div>          
                </fieldset>              
            </form>
        </>
   );


}