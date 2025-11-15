import React, { useEffect, useState } from 'react'
// import StaffTop from './StaffTop'
import { Button, Card, Col, Row,Modal,Table,Form} from 'react-bootstrap'
import CryptoJS from "crypto-js";
import axios from 'axios';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import moment from "moment"; // Import moment.js for date formatting



function Staffhome() {
  const SECRET_KEY = "kqeowdjsbnjqbsiudqbvwjdbuqwgbdjs sjd sjdsouddinqoiewhdoiwndoiqwhdklnskldjshDJNDWHQDUWBDKJsbd"; // Use a strong secret key (keep this secure)
  const [classDetails,setClassDetails] = useState([]);
  const [showClassModal,setShowClassModal] = useState(false);
  const [showTakeAttendenceModal,setShowTakeAttendenceModal] = useState(false);
  const [classData,setClassData]= useState([]);
  const [classCode,setClassCode] = useState("");
  const [search, setSearch] = useState("");
  // const [attendanceDetails, setAttendanceDetails] = useState([]);
  // Check if classData.classStudents is valid, otherwise use an empty array
  const students = classData.classStudents || [];
 const [attendanceStatus, setAttendanceStatus] = useState([]);
  const [attendanceDetails, setAttendanceDetails] = useState([]);

  useEffect(() => {
    const fetchAttendanceStatus = async () => {
      try {
        const response = await axios.get("http://localhost:9481/checkAttendanceForAll");
        setAttendanceStatus(response.data);
      } catch (error) {
        console.error("Error fetching attendance status:", error);
      }
    };
  
    fetchAttendanceStatus();
  }, []);
  // / Function to check if attendance has been taken for today's date
  const isAttendanceTaken = (classId) => {
    const classStatus = attendanceStatus.find(
      (status) => status.classId === classId
    );
    return classStatus ? classStatus.attendanceTaken : false;
  };
// State to track attendance for each student
const [attendance, setAttendance] = useState(
  students.reduce((acc, student) => {
    acc[student.studentId] = null; // Default to null (not yet marked)
    return acc;
  }, {})
);

// Handle attendance marking
const handleAttendance = (studentId, status) => {
  setAttendance((prevAttendance) => ({
    ...prevAttendance,
    [studentId]: status,
  }));
};

// Prepare attendance data for submission
const attendanceData = Object.keys(attendance).map((studentId) => ({
  studentId,
  status: attendance[studentId],
}));

// Handle form submission to save attendance
const handleSubmitAttendance = async () => {
  try {
    const response = await fetch('http://localhost:9481/mark-daily-attendance', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ classCode, attendanceData }),
    });

    const result = await response.json();
    if (response.ok) {
      alert(result.message);
      window.location.reload();
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error('Error marking attendance:', error);
    alert('Error marking attendance');
  }
};



  const decryptData = (encryptedText) => {
    if (!encryptedText) return null;
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedText, SECRET_KEY);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error("Decryption failed:", error);
      return null;
    }
  };
  
  // Example Usage
  const userId = decryptData(localStorage.getItem("userId"));

  const getClassesByInstructor = async (staffId) => {
    try {
      const response = await axios.get(`http://localhost:9481/getclassesByStaffId/${staffId}`);
      // console.log("Classes fetched:", response.data); // Debugging
      setClassDetails(response.data);
    } catch (error) {
      console.error("Error fetching classes:", error.response?.data || error.message);
    }
  };
  // Get class Details by ID
  const getClassById = async(id)=>{
    try {
      const response = await axios.get(`http://localhost:9481/getClassById/${id}`);
      console.log(response.data);
      setClassData(response.data);
      return response.data;
    }catch(err){
      console.log(err);
    }
  }
    // Filter classes based on search input
    const filteredClasses = classDetails.filter((classItem) =>
      classItem.classCode.toLowerCase().includes(search.toLowerCase()) ||
      classItem.courseTitle.toLowerCase().includes(search.toLowerCase())
    );
 
  
  
// const getUserDetails = async()=>{
//   const response = await axios.get(`http://localhost:9481/getStaffDetails/${userId}`);
//   console.log(response.data);
//   setuserDetails(response.data);
// }  
useEffect(()=>{

  getClassesByInstructor(userId);
  // console.log(students)
})

  return (
    <div>
      
      <center>

      <Form.Group style={{backgroundColor:"lightgray",padding:"5px",boxShadow:"5px 5px 5px 5px gray",borderRadius:"10px",marginTop:"20px"}} className="mb-3">
        <Form.Control
          type="search"
          placeholder="Search by Class Code or Course Title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{width:"300px",padding:"8px",border:"0.5px solid black"}}
        />
      </Form.Group> <hr></hr>
     <center>
     <Row style={{ marginTop: "30px" }}>
  {filteredClasses.length > 0 ? (
    filteredClasses.map((cls, index) => {
      const classAttendance = attendanceDetails.find((a) => a.classId === cls._id);
      return (
        <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
          <Card border="secondary" style={{ width: "100%", boxShadow: "10px 13px 13px lightgray" }} className="class-card">
            <Card.Header className="bg-success text-white">
              <strong>Class Code:</strong> {cls.classCode}
            </Card.Header>
            <Card.Body>
              <Card.Title style={{ backgroundColor: "lightgray", borderRadius: "10px", fontWeight: "bold" }}>
                {cls.courseTitle}
              </Card.Title>
              <hr />
              <Card.Text>
              <strong>Instructor Name:</strong> {cls.Instructor ? JSON.parse(cls.Instructor).empName : 'Not Available'} <br />
              <strong>Total Students:</strong> <span style={{ color: "red", fontWeight: "bold" }}>{cls.classStudents.length}</span>
              </Card.Text>
            </Card.Body>
            <Card.Footer>
              <Button
                onClick={() => {
                  setShowClassModal(true);
                  getClassById(cls._id);
                }}
                variant="success"
                style={{ fontWeight: "bold" }}
              >
                Check
              </Button>
              <Button
  onClick={() => {
    if (!isAttendanceTaken(cls._id)) {
      setShowTakeAttendenceModal(true);
      getClassById(cls._id);
      setClassCode(cls.classCode);
    }
  }}
  variant="warning"
  style={{ fontWeight: "bold", margin: "10px" }}
  disabled={isAttendanceTaken(cls._id)} // Disable if attendance has been taken
>
  {isAttendanceTaken(cls._id) ? "Attendance Taken" : "Take Attendance"}
</Button>

            </Card.Footer>
          </Card>
        </Col>
      );
    })
  ) : (
    <p>No classes found for this instructor.</p>
  )}
</Row>

     </center>
      </center>

       {/* Class Details */}
      <Modal scrollable size='lg' show={showClassModal} onHide={()=>{setShowClassModal(false)}}>
        <Modal.Header closeButton>
        <Modal.Title style={{ fontFamily: "serif", fontWeight: "bold" }}>Class Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Table responsive bordered style={{ textAlign: "center", width: "100%" }}>
  <thead>
    <tr>
      <th>Class Code</th>
      <th>Course Title</th>
      <th>Instructor</th>
      <th>Class Duration</th>
      <th>Class Timings</th>
      <th>Created On</th>
    </tr>
  </thead>
  <tbody>
    {classData ? (
      <tr>
        <td>{classData.classCode}</td>
        <td>{classData.courseTitle}</td>
        <td>
          {classData.Instructor
            ? (() => {
                try {
                  const instructor = JSON.parse(classData.Instructor);
                  return `${instructor.empName}(${instructor.empId})`;
                } catch (error) {
                  return "Invalid Instructor Data";
                }
              })()
            : "No Instructor"}
        </td>
        <td>{classData.classDuration}</td>
        <td>{classData.classTimings}</td>
        <td>{new Date(classData.createdOn).toLocaleDateString()}</td>
      </tr>
    ) : (
      <tr>
        <td colSpan="6">No class data available</td>
      </tr>
    )}
  </tbody>
</Table> <hr/>
{/* Student Table */}
<h4 style={{ fontFamily: "serif", fontWeight: "bold",textAlign:"center",backgroundColor:"lightgray",borderRadius:"20px",fontWeight:"bold",boxShadow:"2px 2px 2px 2px gray" }}>Students</h4>
<div style={{ height: "20vh", overflowY: "auto" }}>
<Table bordered style={{ textAlign: "center", width: "100%" }}>
  <thead style={{ position: "sticky", top: 0, background: "#f8f9fa", zIndex: 1 }}>
    <tr>
      <th>Student ID</th>
      <th>Student Name</th>
      <th>Student Today's Attendance</th>
      <th>All Attendance</th>
    </tr>
  </thead>
  <tbody>
  {classData.classStudents && classData.classStudents.length > 0 ? (
    classData.classStudents.map((student, index) => {
      // Find today's attendance record for this student (most recent attendance record)
      const todayAttendance = classData.attendance
        .filter((attendance) =>
          attendance.records.some(
            (record) => record.studentId === student.studentId
          )
        )
        .sort((a, b) => new Date(b.date) - new Date(a.date))[0]; // Sort by date and get the most recent one

      // Check if student is present in the most recent attendance record
      const isPresentToday = todayAttendance
        ? todayAttendance.records.find(
            (record) => record.studentId === student.studentId
          )?.status === "present"
        : false;

      return (
        <tr key={index}>
          <td>{student.studentId}</td>
          <td>{student.studentName}</td>
          <td
            style={{
              color: isPresentToday ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            {isPresentToday ? "Present" : "Absent"}
          </td>
          <td>{student.attendance ? student.attendance.length : 0} sessions attended</td>
        </tr>
      );
    })
  ) : (
    <tr>
      <td colSpan="4">No students enrolled</td>
    </tr>
  )}
</tbody>

</Table>

</div>
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>{setShowClassModal(false)}}>
            Close
          </Button>
         
        </Modal.Footer>
      </Modal>

      {/* Attendance Details */}
      <Modal scrollable show={showTakeAttendenceModal} onHide={()=>{setShowTakeAttendenceModal(false)}}>
        <Modal.Header closeButton>
          <Modal.Title style={{fontWeight:"bold"}}>Take Attendance</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Table bordered style={{ textAlign: "center", width: "100%" }}>
  <thead style={{ position: "sticky", top: 0, background: "#f8f9fa", zIndex: 1 }}>
    <tr>
      <th>Student ID</th>
      <th>Student Name</th>
      <th>Attendance</th>
    </tr>
  </thead>
  <tbody>
    {students.length > 0 ? (
      students.map((student, index) => {
        const attendanceStatus = attendance[student.studentId];
        const rowStyle =
          attendanceStatus === "present"
            ? { backgroundColor: "lightgreen" }
            : attendanceStatus === "absent"
            ? { backgroundColor: "lightcoral" }
            : {}; // Default (no attendance marked)

        return (
          <tr key={index} style={rowStyle}>
            <td>{student.studentId}</td>
            <td>{student.studentName}</td>
            <td>
              <Button
                onMouseOut={(e) => (e.target.style.border = "0px solid black")}
                onMouseMove={(e) => (e.target.style.border = "1px solid black")}
                style={{
                  margin: "5px",
                  backgroundColor: attendanceStatus === "present" ? "green" : "lightgray",
                  border: "0px solid black",
                }}
                onClick={() => handleAttendance(student.studentId, "present")}
                disabled={attendanceStatus === "present"} // Disable "Present" button if already marked present
              >
                <CheckIcon/>
              </Button>
              <Button
                onMouseOut={(e) => (e.target.style.border = "0px solid black")}
                onMouseMove={(e) => (e.target.style.border = "1px solid black")}
                style={{
                  margin: "5px",
                  backgroundColor: attendanceStatus === "absent" ? "red" : "lightgray",
                  border: "0px solid black",
                }}
                onClick={() => handleAttendance(student.studentId, "absent")}
                disabled={attendanceStatus === "absent"} // Disable "Absent" button if already marked absent
              >
                <CloseIcon/>
              </Button>
            </td>
          </tr>
        );
      })
    ) : (
      <tr>
        <td colSpan="3">No students enrolled</td>
      </tr>
    )}
  </tbody>
</Table>


      {/* Submit Button */}
      <Button style={{fontWeight:"bold"}} variant="success" onClick={handleSubmitAttendance} disabled={Object.values(attendance).includes(null)}>
        Submit Attendance
      </Button>
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>{setShowTakeAttendenceModal(false)}}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>
      
    </div>
  )
}

export default Staffhome