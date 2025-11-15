import React, { useEffect, useState } from 'react'
import TopNav from './TopNav'
import Card from 'react-bootstrap/Card';
import { Row, Col, Button,Container, CardHeader, CardFooter,Form,Modal, Table } from 'react-bootstrap'
import axios from 'axios';



function Adminhome() {
  const [classes,setClasses] = useState([]);
  const [search, setSearch] = useState("");
  const [showAddStudents, setShowAddStudents] = useState(false);
  const [allStudents,setAllStudents] = useState([]);
  const [searchStudents,setSearchStudents] = useState('')
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [classId,setClassId]= useState(null);
  const [classStudents,setClassStudents] = useState([]);
  const [remainingStudents,setRemainingStudents] = useState([]);
const [showClassModal,setShowClassModal] = useState(false);
const [classData,setClassData]= useState([]);

  const getAllClasses = async()=>{
    try{
      const response =  await axios.get('http://localhost:9481/getAllClasses');
      setClasses(response.data);
    }catch(err){
      console.log(err)
    }
  }
  useEffect(()=>{
    getAllClasses();
  })
  useEffect(() => {
    console.log("Updated classId inside Modal:", classId);
  }, [classId]);  // Runs every time classId changes
  

  // Filter classes based on search input
  const filteredClasses = classes.filter((classItem) =>
    classItem.classCode.toLowerCase().includes(search.toLowerCase()) ||
    classItem.courseTitle.toLowerCase().includes(search.toLowerCase())
  );
  // Get All Studenst Details
  const getAllStudents = async (id) => {
    try {
      const response = await axios.get(`http://localhost:9481/getStudentsByClassId/${id}`);
  
      // Store class students and remaining students separately
      setClassStudents(response.data.classStudents);
      setRemainingStudents(response.data.remainingStudents);
      setClassId(id);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };
  
  // Filter students based on search input
  const filteredStudents = remainingStudents.filter(
    (item) =>
      item.name.toLowerCase().includes(searchStudents.toLowerCase()) ||
      item.stdIdNo.toString().includes(searchStudents)
  );

  // Handle checkbox selection
  const handleCheckboxChange = (student) => {
    setSelectedStudents((prev) => {
      if (prev.some((s) => s.stdIdNo === student.stdIdNo)) {
        return prev.filter((s) => s.stdIdNo !== student.stdIdNo);
      } else {
        return [...prev, student];
      }
    });
  };

  // Handle Add button click (send selected students to backend)
  const handleAddStudents = async () => {
    if (selectedStudents.length === 0) {
      alert("Please select at least one student.");
      return;
    }

    try {
      await axios.post("http://localhost:9481/add-student", {
        classId,
        students: selectedStudents.map(({ name, stdIdNo }) => ({
          studentName: name,
          studentId: stdIdNo,
        })),
      });

      alert("Students added successfully!");
      setShowAddStudents(false);
    } catch (error) {
      console.error("Error adding students:", error);
      alert("Failed to add students. Please try again.");
    }
  };

//  Get Class Details By ID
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


  return (
    <div>
      <TopNav/>
      <center>
    <Container className="mt-4">
      {/* Search Input */}
      <Form.Group style={{backgroundColor:"lightgray",padding:"5px",boxShadow:"5px 5px 5px 5px gray",borderRadius:"10px"}} className="mb-3">
        <Form.Control
          type="search"
          placeholder="Search by Class Code or Course Title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{width:"300px",padding:"8px",border:"0.5px solid black"}}
        />
      </Form.Group> <hr></hr>

      <Row className="g-4">
        {filteredClasses.length > 0 ? (
          filteredClasses.map((classItem, index) => {
            let instructor = {};
            try {
              instructor = typeof classItem.Instructor === "string" ? JSON.parse(classItem.Instructor) : classItem.Instructor;
            } catch (error) {
              console.error("Error parsing Instructor data:", error);
            }

            return (
              <Col key={index} md={4} sm={6}>
                <Card className="shadow">
                  <CardHeader className="bg-success text-white">
                    <Card.Title style={{ fontFamily: "serif", textAlign: "left" }}>
                      <span style={{ fontFamily: "monospace" }}>Class Code:</span>{" "}
                      <span style={{ fontWeight: "bolder" }}>{classItem.classCode}</span>
                    </Card.Title>
                  </CardHeader>
                  <Card.Body style={{ textAlign: "left" }}>
                    <Card.Text>
                      <strong style={{ fontFamily: "monospace",backgroundColor:"whitesmoke",padding:"3px",borderRadius:"10px" }}>Course Title:</strong> {classItem.courseTitle}
                    </Card.Text>
                    <Card.Text>
                      <strong style={{ fontFamily: "monospace",backgroundColor:"whitesmoke",padding:"3px",borderRadius:"10px" }}>Instructor:</strong> {instructor?.empName || "N/A"}
                    </Card.Text>
                    <Card.Text>
                      <strong style={{ fontFamily: "monospace",backgroundColor:"whitesmoke",padding:"3px",borderRadius:"10px" }}>Time:</strong> {classItem.classTimings}
                    </Card.Text>
                    <Card.Text>
                      <strong style={{ fontFamily: "monospace",backgroundColor:"whitesmoke",padding:"3px",borderRadius:"10px" }}>Duration:</strong> {classItem.classDuration}
                    </Card.Text>
                  </Card.Body>
                  <CardFooter style={{backgroundColor:"whitesmoke"}} className="d-flex justify-content-center">
                    <Button onClick={()=>{setShowClassModal(true);console.log("Selected Class ID:", classItem._id);getClassById(classItem._id);}} variant="secondary" style={{ marginRight: "10px", fontWeight: "bold" }}>
                      Check
                    </Button>
                    <Button onClick={()=>{setShowAddStudents(true);console.log("Selected Class ID:", classItem._id);getAllStudents(classItem._id);}} variant="warning" style={{ marginLeft: "10px", fontWeight: "bold" }}>
                      Add Students
                    </Button>
                  </CardFooter>
                </Card>
              </Col>
            );
          })
        ) : (
          <p className="text-center text-muted">No classes found</p>
        )}
      </Row>
    </Container>

 {/* Add Students Modal */}

 <Modal size='md' show={showAddStudents} onHide={() => { setShowAddStudents(false); setClassId(""); setSelectedStudents([]); }}>
  <Modal.Header closeButton>
    <Modal.Title style={{ fontFamily: "serif", fontWeight: "bold" }}>Add Students</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <div style={{ padding: '20px' }}>
      {/* Search Input */}
      <Form.Control
        type="text"
        placeholder="Search by ID or Name"
        value={searchStudents}
        onChange={(e) => setSearchStudents(e.target.value)}
        className="mb-3"
        style={{ border: "0.5px solid black", backgroundColor: "whitesmoke" }}
      />

      {/* Table */}
      <div style={{ height: "20vh", overflowY: "auto", border: "1px solid #ddd" }}>
  <Table bordered striped  style={{ textAlign: "center", borderCollapse: "separate", width: "100%" }}>
    <thead style={{ position: "sticky", top: 0, background: "white", zIndex: 1 }}>
      <tr>
        <th>Check</th>
        <th>Student ID</th>
        <th>Student Name</th>
      </tr>
    </thead>
    <tbody>
      {filteredStudents.length > 0 ? (
        filteredStudents.map((item, index) => (
          <tr key={index}>
            <td>
              <input
                type="checkbox"
                checked={selectedStudents.some((s) => s.stdIdNo === item.stdIdNo)}
                onChange={() => handleCheckboxChange(item)}
              />
            </td>
            <td>{item.stdIdNo}</td>
            <td>{item.name}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="3">No students found</td>
        </tr>
      )}
    </tbody>
  </Table>
</div>

<hr></hr>
      <h4 style={{textAlign:"center",backgroundColor:"lightgray",border:"1px solid black",borderRadius:"20px",fontWeight:"bold",boxShadow:"2px 2px 2px 2px gray"}}>⬇️ Class Students ⬇️ </h4>
      <div style={{ height: "20vh", overflowY: "auto", border: "1px solid #ddd" }}>
  <Table bordered striped style={{ textAlign: "center", borderCollapse: "separate", width: "100%" }}>
    <thead style={{ position: "sticky", top: 0, background: "white", zIndex: 1 }}>
      <tr>
        <th>Student ID</th>
        <th>Student Name</th>
      </tr>
    </thead>
    <tbody>
      {classStudents.length > 0 ? (
        classStudents.map((item, index) => (
          <tr key={index}>
            <td>{item.stdIdNo}</td>
            <td>{item.name}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="2">No students found</td>
        </tr>
      )}
    </tbody>
  </Table>
</div>

    </div>
    <Button style={{fontWeight:"bold"}} variant="success" onClick={()=>{{handleAddStudents();}}}>Add</Button>
  </Modal.Body>
  <Modal.Footer>
    <Button style={{ fontWeight: "bold" }} variant="danger" onClick={() => { setShowAddStudents(false); setClassId(""); setSelectedStudents([]); }}>
      Close
    </Button>
  </Modal.Footer>
</Modal>

{/* Class Modal */}
<Modal  size='lg' show={showClassModal} onHide={()=>{setShowClassModal(false)}}>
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
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>setShowClassModal(false)}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>

      </center>
     
    </div>
  )
}

export default Adminhome