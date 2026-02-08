import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import Main from "./components/Home/Main.jsx";
import CourseBox from "./components/Home/Coursebox.jsx";

export default function Home() {
  let course = {
    title: "first course",
    details: "this is my first course",
  };
  return (
    <div>
      <Header />
      <Main />
      <Footer />

      <CourseBox
        course={{
          title: "react course",
          details: "frontend",
        }}
      />

      <CourseBox course={course} />
    </div>
  );
}
