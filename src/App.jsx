import Card from "./components/Card";

export default function App() {
  const listofscholarship = [
    {
      image:
        "https://scholarships365.info/images/images-data/spain-scholarships-programs-without-ielts-undergraduate-masters-phd-degree-1.jpg",
      date: "January 20, 2026",
      title: "Study in Spain Without IELTS on Scholarship [Fully Funded]",
      link: "https://scholarships365.info/study-in-spain-without-ielts-on-scholarship-fully-funded"
    },
    {
      image:
        "https://scholarships365.info/images/images-data/study-abroad-scholarships-for-international-student.jpg",
      date: "January 19, 2026",
      title: "10 Top Study Abroad Scholarships 2026 [Fully Funded]",
      link: "https://scholarships365.info/study-abroad-scholarships"
    },
    {
      image:
        "https://scholarships365.info/images/images-data/wuhan-university-csc-scholarship-for-international-students-2022-2023-2024.png",
      date: "January 18, 2026",
      title: "Wuhan University CSC Scholarship 2026 in China Fully Funded",
      link: "https://scholarships365.info/wuhan-university-csc-scholarship"
    },
    {
      image:
        "https://scholarships365.info/images/images-data/north-china-electric-power-university-scholarships-for-international-students.webp",
      date: "January 18, 2026",
      title: "North China Electric Power University Scholarships 2026",
      link: "https://scholarships365.info/north-china-electric-power-university-scholarships"
    },
    {
      image:
        "https://scholarships365.info/images/images-data/taiwan-scholarships-2020-440-1.jpg",
      date: "January 16, 2026",
      title: "Taiwan Scholarships 2026 for International Students",
      link: "https://scholarships365.info/taiwan-scholarships"
    },
    {
      image:
        "https://scholarships365.info/images/images-data/netherlands-scholarships-2026-2027-for-undergraduate-masters-phd-no-ielts.jpg",
      date: "January 15, 2026",
      title: "Netherlands Scholarships 2026 for Undergraduate, Master, PhD",
      link: "https://scholarships365.info/netherlands-scholarships-for-undergraduate-masters-phd-no-ielts"
    },

  ];

  return (
    <div>
      <h1>International Scholarship 2026-2027</h1>
      <div className="cardcontainer">
        {
            listofscholarship.map((data, index) => {
                return (
                    <Card image={data.image} thedate={data.date} thetitle={data.title} link={data.link} key={index} />
                )
            })
        }
      </div>
    </div>
  );
}
