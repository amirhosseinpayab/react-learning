export default function CourseBox(props) {
  return (
    <div>
      <h2>title : {props?.course?.title}</h2>
      <p>details : {props?.course?.details}</p>
    </div>
  );
}
