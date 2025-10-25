import{ Container, Form, Alert, Button }from "react-bootstrap";
import{ useRef, useState }from "react";

function IceCream()
{

   const rName= useRef();
   const[name, setName]= useState("");
   const[tuty, setTuty]= useState(true);
   const[choco, setChoco]= useState(false);
   const[oreo, setOreo]= useState(false);
   const[msg, setMsg]= useState("");

   const hName=(event)=>{setName(event.target.value);}
   const hTuty=(event)=>{setTuty(event.target.checked);}
   const hChoco=(event)=>{setChoco(event.target.checked);}
   const hOreo=(event)=>{setOreo(event.target.checked);}

   const show=()=>{

      if(name==="")
      {

          setMsg("please enter name");
          rName.current.focus();
          return;
      }
     
      let choice=[];
      if(tuty) choice.push("Tuty Fruity");
      if(choco)  choice.push("Choco Chips");
      if(oreo)  choice.push("Oreo");

      let ans="Name= "+name+" | Choice="+choice;
      setMsg(ans);
  }

  return(

      <Container>
            <h1>Ice Cream Topping App</h1>
            <Form>
                 <Form.Label/>Enter name
                 <Form.Control type="text"  ref={rName}  onChange={hName}/>
                 <br/>
                 <Form.Label/>Select the Flavour
                 <Form.Check type="checkbox"     label="Tuty Fruity"  defaultChecked={true} checked={ tuty } onChange={hTuty}/>
                 <Form.Check type="checkbox"     label="Choco Chips" checked={ choco }  onChange={hChoco}/>
                 <Form.Check type="checkbox"      label="Oreo"   checked={ oreo } onChange={hOreo}/>
                 <br/><br/>
                  <div className="d-grid gap-2">
                     <Button variant="outline-info" size="lg" onClick={ ()=>{ show(); }}>Submit</Button> 
                 </div>

            </Form>
            <br/>
            <h2>{(msg) && (<Alert variant="secondary">{ msg }</Alert>)}</h2>

      </Container>

  );

}
export default IceCream;