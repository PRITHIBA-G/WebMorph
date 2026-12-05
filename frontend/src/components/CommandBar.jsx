import {useState} from "react";
function CommandBar({ onSubmit }) {
  const [command, setCommand] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!command.trim()) return;
    onSubmit(command);
    setCommand("");
  };
  return (
    
    <form className="command-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What would you like to do? e.g.Show me all patients in the cardiology department"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
      />
      <button type="submit">Adapt Workspace</button>
      <button type="button"onClick={() => setCommand("")}>Clear</button>  
    
    </form>
    );
}
export default CommandBar;
