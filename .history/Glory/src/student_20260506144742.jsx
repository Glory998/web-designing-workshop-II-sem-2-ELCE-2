function Student(props){
    return (
        <div classname="student-card">
            <h2>{props.name}</h2>
            <p>Course: {props.course}</p>
            <p>Marks: {props.marks}</p>
            </div>
    );
}
export default Student;
     