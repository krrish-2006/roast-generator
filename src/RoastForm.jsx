function RoastForm(props) {
  return (
    <>
      <input
        value={props.name}
        onChange={(e) => props.setName(e.target.value)}
        placeholder="Enter your friend's name to generate a compliment about themselves"
      />
      <button onClick={props.handleRoast}>Compliment!</button>
    </>
  );
}

export default RoastForm;