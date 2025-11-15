import React, { useEffect, useRef, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Modal from 'react-bootstrap/Modal';
import { Form, Col, Row,Button, InputGroup, Table, ModalBody, FormControl } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { CircularProgress } from "@mui/material"; // Ensure you have @mui/material installed
import { fontSize } from '@mui/system';
import CryptoJS from "crypto-js";


function TopNav() {
  const [showBilling,setShowBilling] = useState(false);
  const [showStaff,setShowStaff] = useState(false);
  const [showCreateInstructor,setShowCreateInstructor] = useState(false);
  const [showCreateStudent,setShowCreateStudent] = useState(false);
  const [showStudents,setShowStudents] = useState(false);
  const [showCreateClass,setShowCreateClass] = useState(false);
  const [showAllAccounts,setShowAllAccounts] = useState(false);
  const printRef = useRef();
 const [showProfile,setShowProfile] = useState(false)
 const [showAccounts,setShowAccounts] = useState(false);
 const navigate = useNavigate();
 const formRef = useRef(null);
 const [errors, setErrors] = useState({});
 const [students,setStudents] = useState([]);
 const [studentDetails,setStudentDetails] = useState([]);
 const [formErrors, setFormErrors] = useState({});
  // Default Date and Time
  const todayDate = new Date().toISOString().split('T')[0]; // Today's date in YYYY-MM-DD format
  const [enrollmentNumber, setEnrollmentNumber] = useState('');
  const [editableDetails, setEditableDetails] = useState({});
  const [showEditForm, setShowEditForm] = useState(false); // Add this line
  const [staffCount, setStaffCount] = useState(0); // To store the total staff count
  const [staffDetails,setStaffDetails] = useState([]);
  const [loading, setLoading] = useState(false); // State to manage loader
  const [staffloading, setStaffLoading] = useState(false);
  const [showStaffDetails,setShowStaffDetails] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [searchStaffDetails,setSearchStaffDetails]= useState("");
  const [searchBillDetails,setSearchBillDetails]= useState("");

const [formData, setFormData] = useState({
    name: '',
    address: '',
    phoneNo: '',
    altPhoneNo: '',
    email: '',
    bloodGroup: '',
    disability: '',
    courseTitle: '',
    languages: '',
    stdIdNo: '',
    duration: '',
    courseFee: '',
    softwareUsed: '',
    paymentMethod: '',
    installments: [
      { amount: '', dueDate: '' },
      { amount: '', dueDate: '' },
    ], // Initialize installments array with 2 installments
    counselorSignature: 'QuickStep Managment',
    password:'',
  });
  const [searchTerm, setSearchTerm] = useState(""); // State to store search input
  const [filteredStudents, setFilteredStudents] = useState(students);
  const [isDataFetched, setIsDataFetched] = useState(false); // Flag to check if students data has been fetched
  const [billCount,setBillCount] = useState("");
  const [isloading,setIsLoading] = useState(false);
  const [showBills,setShowBills] = useState(false);
  const [billsTable,setBillsTable] = useState([]);
  const [showCopyBill,setShowCopyBill] = useState(false);
   const [userDetails,setuserDetails] = useState([]);
   const SECRET_KEY = "kqeowdjsbnjqbsiudqbvwjdbuqwgbdjs sjd sjdsouddinqoiewhdoiwndoiqwhdklnskldjshDJNDWHQDUWBDKJsbd"; // Use a strong secret key (keep this secure)
  const [StaffformData, setStaffformData] = useState({
    empId: '',  // empId will be set dynamically
    empName: '',
    email: '',
    phone: '',
    address: '',
    type: 'Full-time', // Default to 'Full-time'
    usertype: 'Staff', // Default to 'Staff'
    password:'',
  });
  const initialClassData = {
    classCode: "",
    courseTitle: "",
    instructor: "",
    classTimings: "",
    classDuration: "",
    classStudents: []
  };
  
  const [classData, setClassData] = useState(initialClassData);
// State to store form data
const [billFormData, setBillFormData] = useState({
  billNo:"",
  date: new Date().toISOString().split('T')[0],
  enrolmentNo: "QSA-",
  centre: "",
  name: "",
  receivedAmount: "",
  receivedAmountWords: "",
  course: "",
  dueAmount: "",
  dueDate: "",
  chequeNo: "",
  bank: "",
  branch: "",
});
const [selectedBill, setSelectedBill] = useState(null);
const printCopyRef = useRef();
const [billDetails, setBillDetails] = useState([]); // Ensure it's always an array
const tableRef = useRef(null);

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

const getUserDetails = async () => {
 try {
   const response = await axios.get(`http://localhost:9481/getStaffDetails/${userId}`);     
   // ✅ Extract the actual user object from response
   setuserDetails(response.data.user);      
 } catch (error) {
   console.error("Error fetching user details:", error);
 }
};

useEffect(()=>{
getUserDetails();
})

// Handle change in form inputs
const handleBillChange = (e) => {
  setBillFormData({ 
    ...billFormData, 
    [e.target.name]: e.target.value,
    billNo: billCount  // Set billno as billCount
  });
};


  useEffect(() => {
    // Fetch the total count of staff when the component mounts
    const fetchStaffCount = async () => {
      try {
        const response = await axios.get('http://localhost:9481/staff/count');
        setStaffCount(response.data.count);
      } catch (error) {
        console.error('Error fetching staff count:', error);
      }
    };

    fetchStaffCount();
     // Fetch the total count of staff when the component mounts
     const fetchBillCount = async () => {
      try {
        const response = await axios.get('http://localhost:9481/Bill/count');
        setBillCount(response.data.count);
      } catch (error) {
        console.error('Error fetching staff count:', error);
      }
    };

    fetchBillCount();
  }, []);

  const handleStaffChange = (e) => {
    const { name, value } = e.target;
    setStaffformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleStaffSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submit behavior
    setStaffLoading(true);

    // Validate the form data (basic example)
    if (!StaffformData.empName || !StaffformData.email || !StaffformData.phone || !StaffformData.address) {
      alert('Please fill in all fields.');
      return;
    }

    // Set the empId dynamically based on the total staff count
    const newEmpId = `QSA-EMP${staffCount + 1}`; // EMP1, EMP2, EMP3, etc.

    try {
      // Include the empId in the data
      const response = await axios.post('http://localhost:9481/addStaff', { 
        ...StaffformData, 
        empId: newEmpId ,
        password:`${newEmpId}-${StaffformData.phone}`
      });

      // Handle success response
      alert('Staff member added successfully!');
      console.log(response.data);

      // Reset form after submission (optional)
      setStaffformData({
        empId: '', // empId will be set dynamically
        empName: '',
        email: '',
        phone: '',
        address: '',
        type: 'Full-time',
        usertype: '', // Reset to default
      });

      // Update the staff count after submission (optional)
      setStaffCount(staffCount + 1);
    } catch (error) {
      // Handle error response
      alert('Error adding staff member');
      console.error(error);
    }finally{
      setStaffLoading(false);
    }
  };

  
  // Handle general input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle installment input changes
  const handleInstallmentChange = (e, index, field) => {
    const { value } = e.target;
    const updatedInstallments = [...formData.installments];
    updatedInstallments[index][field] = value;
    setFormData({
      ...formData,
      installments: updatedInstallments,
    });
  };

  const validateForm = () => {
    const errors = {};
    
    // Loop through formData keys and validate fields except 'password' and 'installments'
    Object.keys(formData).forEach((field) => {
      if (field !== 'installments' && field !== 'password' && field !== 'stdIdNo'  && !formData[field]) {
        errors[field] = `${field} is required`;
      }
    });
  
    // Validate installment fields only if paymentMethod is 'Installment'
    if (formData.paymentMethod === 'Installment') {
      formData.installments.forEach((installment, index) => {
        // Validate each installment's amount and dueDate fields
        if (!installment.amount) {
          errors[`installment${index}Amount`] = `Installment ${index + 1} amount is required.`;
        }
        if (!installment.dueDate) {
          errors[`installment${index}DueDate`] = `Installment ${index + 1} due date is required.`;
        }
      });
    }
  
    setFormErrors(errors);
    console.log(errors);
    return Object.keys(errors).length === 0; // Return true if no errors exist
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    if (validateForm()) {
      setLoading(true); // Show the loader

      try {
        const preparedData = {
          ...formData,
          stdIdNo: enrollmentNumber, // Include the enrollment number (QSExxx)
          languages: formData.languages.split(",").map((lang) => lang.trim()),
          courseFee: parseFloat(formData.courseFee),
          installments:
            formData.paymentMethod === "Installment"
              ? formData.installments.map((installment, index) => ({
                  installmentNo: index + 1,
                  amount: parseFloat(installment.amount).toFixed(2),
                  dueDate: !isNaN(new Date(installment.dueDate).getTime())
                    ? new Date(installment.dueDate).toISOString().split("T")[0]
                    : new Date().toISOString().split("T")[0],
                  status: "Pending",
                }))
              : [],
          password: `${enrollmentNumber}${formData.phoneNo}`,
          createdAt: new Date(),
        };

        console.log("Prepared Data:", preparedData);

        const response = await axios.post(
          "http://localhost:9481/registrationform",
          preparedData,
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (response.status === 201) {
          alert("Student record created successfully ✅");
          window.location.reload();
        } else {
          alert("Something went wrong. Please try again.");
          console.log("Error Response:", response);
        }
      } catch (error) {
        console.error("Error creating student record:", error);
        alert(`Error: ${error.response?.data?.message || error.message}`);
      } finally {
        setLoading(false); // Hide the loader
      }
    }
  };

  const handlePrint = () => {
  const printContent = printRef.current.cloneNode(true); // Clone the print content
  const originalContent = document.body.innerHTML; // Save original content
  
  document.body.innerHTML = printContent.innerHTML; // Replace body with print content
  document.body.style.display = "block"; // Ensure content is visible

  window.print(); // Trigger print dialog

  document.body.innerHTML = originalContent; // Restore original content
  window.location.reload(); // Reload to prevent UI break
};
 // Fetch student data
const getStudentsDetails = async () => {
  try {
    const response = await axios.get('http://localhost:9481/getstudents');
    const studentsData = response.data;
    console.log(studentsData); // Log the data to check its structure
    setStudents(studentsData);
    setFilteredStudents(studentsData); // Initially show all students
    setIsDataFetched(true); // Set flag to true after data is fetched
  } catch (err) {
    console.log(err);
  }
};
// Filter students based on search term
useEffect(() => {
  const filtered = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  setFilteredStudents(filtered);
}, [searchTerm, students]);

// Handle search input change
const handleSearchChange = (e) => {
  setSearchTerm(e.target.value); // Update search term on input change
};

const getStudentsDetailsofParticularId = async(id)=>{
  try{
    const response = await axios.get(`http://localhost:9481/getstudent/${id}`)
    const student = response.data;
    setStudentDetails(student);
    console.log(student);
  }catch(err){
    console.log(err);
  }
}
useEffect(() => {
  // Fetch the next enrollment number when the form loads
  axios.get('http://localhost:9481/next-enrollment-number')
    .then(response => {
      setEnrollmentNumber(response.data.nextEnrollmentNumber);
    })
    .catch(error => {
      console.error('There was an error fetching the enrollment number!', error);
    });
}, []);
 
useEffect(() => {
  // Initialize editable details with current student details
  if (studentDetails) {
    setEditableDetails({ ...studentDetails });
  }
}, [studentDetails]);

const handleEditClick = () => {
  setShowEditForm(true); // Show the edit form
};

const handleSaveClick = async () => {
  try {
    // Prepare data to update
    const updatedDetails = { ...editableDetails };

    // Send the updated details to the API
    const response = await axios.put(`http://localhost:9481/updateStudent/${studentDetails._id}`, updatedDetails);
    if (response.status === 200) {
      alert("Student details updated successfully ✅");
      setStudentDetails(updatedDetails); // Update state with new details
      setShowEditForm(false); // Hide the edit form
    } else {
      alert("Failed to update student details.");
    }
  } catch (error) {
    console.error("Error updating student details:", error);
    alert("Error updating student details.");
  }
};

const handleeditChange = (e) => {
  const { name, value } = e.target;
  setEditableDetails((prevDetails) => ({
    ...prevDetails,
    [name]: value,
  }));
};

const handleInstallmentStatusChange = (index, newStatus) => {
  const updatedInstallments = [...editableDetails.installments];
  updatedInstallments[index].status = newStatus;
  setEditableDetails((prevDetails) => ({
    ...prevDetails,
    installments: updatedInstallments,
  }));
};

// get Staff Details
const getStaffDetails = async () =>{
  try{
    const response = await axios.get('http://localhost:9481/getStaffDetails');
    const staff = response.data;
    setStaffDetails(staff);
    console.log(staff)
  }catch(err){
    console.log(err)
  }
}

// 🟢 Handle Edit Click
const handleEditStaffClick = (staff) => {
  setEditingRow(staff._id); // Store the editing row ID
  setEditedData({ ...staff }); // Store current staff details for editing
};

// 🟢 Handle Input Change
const handleStafChange = (e, field) => {
  setEditedData({ ...editedData, [field]: e.target.value });
};

// Update Staff Details
const handleSave = () => {
  fetch(`http://localhost:9481/updateStaff/${editedData._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(editedData),
  })
    .then((res) => res.json())
    .then((data) => {
      setStaffDetails((prev) =>
        prev.map((staff) => (staff._id === editedData._id ? data.data : staff))
      );
      setEditingRow(null); // Exit edit mode
    })
    .catch((err) => console.error("Error updating staff:", err));
};

// Handle form change
const handleClassChange = (e) => {
  const { name, value } = e.target;
  setClassData({
    ...classData,
    [name]: value
  });
};

// Handle submit
const handleClassSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post('http://localhost:9481/saveClass', classData);

    // Handle success
    alert("Class Created Successfully ✅ ");
    setClassData(initialClassData); // Reset form
  } catch (err) {
    // Check if the error is related to the class code already existing
    if (err.response && err.response.status === 400 && err.response.data.message === 'Class code already exists') {
      alert("Class code already exists! Please choose a different one.");
    } else {
      // Handle other errors
      console.error('Error saving class data:', err);
      alert("An error occurred while saving the class.");
    }
  }
};

// Filter staff details based on searchTerm
const filteredStaffDetails = staffDetails.filter((e) =>
  e.empName?.toLowerCase().includes(searchStaffDetails.toLowerCase())
);

const handleSearchStaff = (e) => {
  setSearchStaffDetails(e.target.value);
};

// Submit Billing Reciept
const handleSubmitReceipt = async (billFormData) => {
  setIsLoading(true);
  try {
    console.log("Sending Data:", billFormData); // Debugging
    const response = await axios.post("http://localhost:9481/receipts", billFormData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    alert("Receipt saved successfully!");
    setIsLoading(false);
    handlePrint()
    // setShowAccounts(false)

  } catch (error) {
    console.error("Error saving receipt:", error.response?.data || error);
    alert("Error saving receipt. Please try again.");
    setIsLoading(false);

  }
};

// Get All Bills
const getAllBills = async () =>{
  try {
    const response = axios.get("http://localhost:9481/getBills")
    const data = await response;
    setBillsTable(data.data);

  } catch (error) {
    console.log(error);
  }
};
const handleSearchBill = (e) => {
  setSearchBillDetails(e.target.value);
};
// Filter staff details based on searchTerm
const filteredBillDetails = billsTable.filter((e) =>
  e.enrolmentNo?.toLowerCase().includes(searchBillDetails.toLowerCase())
);
// Get Particular Bill Details
const getBillDetails = async (billId) => {
  try {
    const response = await axios.get(`http://localhost:9481/getBill/${billId}`);
    const data = response.data;
        console.log(data)
    // Ensure billDetails is an array
    setBillDetails(Array.isArray(data) ? data : [data]);
  } catch (err) {
    console.error("Error fetching bill details:", err);
    setBillDetails([]); // Prevent undefined issues
  }
};

 // Function to handle print
 const handleCopyPrint = () => {
  const printContent = tableRef.current.innerHTML;
  const newWindow = window.open("", "_blank");
  newWindow.document.write(`
   <html>
  <head>
    <title>QuickStep Academy Bill Copy</title>
    <style>
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th, td {
        border: 1px solid black;
        padding: 8px;
        text-align: left;
      }
      th {
        background-color: #f2f2f2;
      }
      img {
        width: 50%;
      }
      #bg {
        width: 130px;
        margin-left: 50px;
      }
    </style>
  </head>
  <body>
    <center>
      <img
        src="./Images/logo.png"
        alt="Logo"
        style="width: 50%; height: 7vh;"
      />
      <br />
      <small>
        #11, 1st Floor (Above Unilet Store), P&T Colony, 80 Feet Main Road, R T Nagar, Bangalore - 560032
      </small>
      <br />
      <small>
        <strong>PH: 9743034376 / WhatsApp: 9739204786</strong>
        <br />
        <a href="http://quickstepblr.com/" target="_blank" rel="noopener noreferrer">
          www.quickstepblr.com
        </a> |
        <a href="https://quickstepenglishacademy.com/" target="_blank" rel="noopener noreferrer">
          www.quickstepenglishacademy.com
        </a>
      </small>
      <hr />
    </center>

    ${printContent}

    <p><strong>Note:</strong> Fee once paid will not be refunded.</p>

    <!-- Background Image with Correct Width -->
    <img id="bg" src="./Images/bg.png" alt="Background Image" />

    <script>
      window.onload = function() { 
        window.print(); 
        window.close(); 
      }
    </script>
  </body>
</html>

  `);
  newWindow.document.close();
};

  return (
    <div>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="adminhome"><img style={{width:"270px"}} src='./Images/logo.png'></img></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px',fontWeight:"bold",margin:"10px" }}
            navbarScroll
          >
            <Nav.Link onClick={()=>setShowBilling(true)} style={{marginLeft:"55px"}}>Registration</Nav.Link>
            <Nav.Link onClick={()=>setShowStaff(true)} style={{marginLeft:"55px"}}>Staff</Nav.Link>
            <Nav.Link onClick={()=>{setShowStudents(true);getStudentsDetails()}}  style={{marginLeft:"55px"}}> Students</Nav.Link>
            <Nav.Link href="#action2" style={{marginLeft:"55px"}}>Attendance</Nav.Link>
            <Nav.Link onClick={()=>{setShowCreateClass(true);getStaffDetails();getStudentsDetails()}} style={{marginLeft:"55px"}}> Create Classroom</Nav.Link>
            <Nav.Link onClick={()=>setShowAllAccounts(true)} style={{marginLeft:"55px"}}> Accounts</Nav.Link>


          </Nav>
          <Form className="d-flex">
          <img onMouseOut={(e)=>{e.target.style.width="30px"}} onMouseMove={(e)=>{e.target.style.width="33px"}} onClick={()=>{setShowProfile(true)}} style={{width:"30px"}} src='./Images/profile.svg'></img>          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>

{/* Billing Modal */}
    <Modal
    scrollable
        show={showBilling}
        onHide={()=>setShowBilling(false)}
        backdrop="static"
        keyboard={false}
        size='lg'

      >
        <Modal.Header closeButton>
          <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}> Student Billing</Modal.Title>
        </Modal.Header>
        <Modal.Body >
      
  
        <Form
      ref={printRef}
      style={{
        paddingLeft: '25px',
        paddingRight: '25px',
        backgroundColor: 'whitesmoke',
        borderRadius: '10px',
        position: 'relative',
        backgroundImage: 'url("./Images/bg.png")', // Path to your watermark image
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'contain',
        backgroundPosition: 'center',
      }}
      onSubmit={(e)=>handleSubmit(e)}
    >
      <center>
        <img style={{ width: '50%' }} src='./Images/logo.png' alt="logo" />
      </center>
      <hr />
      <Row>
      <Col md={6}>
          <Form.Group controlId="stdIdNo">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Enrollment Number</Form.Label>
            <Form.Control
              type="text"
              name="stdIdNo"
              value={enrollmentNumber} // Display the next "QSE" formatted enrollment number
              readOnly
            />
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="name">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            {formErrors.name && <small style={{ color: 'red' }}>{formErrors.name}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="address">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              placeholder="Enter address"
              value={formData.address}
              onChange={handleChange}
              required
              as="textarea"
            />
            {formErrors.address && <small style={{ color: 'red' }}>{formErrors.address}</small>}
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="phoneNo">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Phone No</Form.Label>
            <Form.Control
              type="text"
              name="phoneNo"
              placeholder="Enter phone number"
              value={formData.phoneNo}
              onChange={handleChange}
              required
            />
            {formErrors.phoneNo && <small style={{ color: 'red' }}>{formErrors.phoneNo}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="altPhoneNo">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Alternate Phone No</Form.Label>
            <Form.Control
              type="text"
              name="altPhoneNo"
              placeholder="Enter alternate phone number"
              value={formData.altPhoneNo}
              onChange={handleChange}
            />
            {formErrors.altPhoneNo && <small style={{ color: 'red' }}>{formErrors.altPhoneNo}</small>}
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="email">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {formErrors.email && <small style={{ color: 'red' }}>{formErrors.email}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="bloodGroup">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Blood Group</Form.Label>
            <Form.Control
              type="text"
              name="bloodGroup"
              placeholder="Enter blood group"
              value={formData.bloodGroup}
              onChange={handleChange}
            />
            {formErrors.bloodGroup && <small style={{ color: 'red' }}>{formErrors.bloodGroup}</small>}
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="disability">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Disability</Form.Label>
            <Form.Control
              type="text"
              name="disability"
              placeholder="Enter disability (if any)"
              value={formData.disability}
              onChange={handleChange}
            />
            {formErrors.disability && <small style={{ color: 'red' }}>{formErrors.disability}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="languages">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Languages</Form.Label>
            <Form.Control
              type="text"
              name="languages"
              placeholder="Enter languages"
              value={formData.languages}
              onChange={handleChange}
            />
            {formErrors.languages && <small style={{ color: 'red' }}>{formErrors.languages}</small>}
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="courseTitle">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Course Title</Form.Label>
            <Form.Control
              type="text"
              name="courseTitle"
              placeholder="Enter course title"
              value={formData.courseTitle}
              onChange={handleChange}
              required
            />
            {formErrors.courseTitle && <small style={{ color: 'red' }}>{formErrors.courseTitle}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="duration">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Duration</Form.Label>
            <Form.Control
              type="text"
              name="duration"
              placeholder="Enter course duration"
              value={formData.duration}
              onChange={handleChange}
              required
            />
            {formErrors.duration && <small style={{ color: 'red' }}>{formErrors.duration}</small>}
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="courseFee">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Course Fee</Form.Label>
            <Form.Control
              type="number"
              name="courseFee"
              placeholder="Enter course fee"
              value={formData.courseFee}
              onChange={handleChange}
              required
            />
            {formErrors.courseFee && <small style={{ color: 'red' }}>{formErrors.courseFee}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="softwareUsed">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Software Used</Form.Label>
            <Form.Control
              type="text"
              name="softwareUsed"
              placeholder="Enter software used"
              value={formData.softwareUsed}
              onChange={handleChange}
            />
            {formErrors.softwareUsed && <small style={{ color: 'red' }}>{formErrors.softwareUsed}</small>}
            <hr />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="paymentMethod">
            <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Payment Method</Form.Label>
            <Form.Control
              as="select"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              required
            >
              <option value="">Select Payment Method</option>
              <option value="Single">Single</option>
              <option value="Installment">Installment</option>
            </Form.Control>
            {formErrors.paymentMethod && <small style={{ color: 'red' }}>{formErrors.paymentMethod}</small>}
            <hr />
          </Form.Group>
        </Col>
      </Row>

      {formData.paymentMethod === 'Installment' && (
        <div>
          <h5 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Installment Details</h5>
          <hr />
          <Row>
            {[...Array(2)].map((_, index) => {
              const installmentNumber = index + 1;
              const defaultDueDate = new Date();

              const formattedDueDate = index === 1 ? '' : defaultDueDate.toISOString().split('T')[0];

              return (
                <Col md={6} key={installmentNumber}>
                  <Form.Group controlId={`installment${installmentNumber}`}>
                    <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
                      Installment {installmentNumber}
                    </Form.Label>
                    <InputGroup className="mb-3">
                      <InputGroup.Text>{index + 1}</InputGroup.Text>
                      <Form.Control type="text" value={`Installment ${installmentNumber}`} readOnly />
                    </InputGroup>
                    <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
                      Amount
                    </Form.Label>
                    <Form.Control
                      type="number"
                      placeholder={`Enter amount for Installment ${installmentNumber}`}
                      value={formData.installments?.[index]?.amount || ''}
                      onChange={(e) => handleInstallmentChange(e, index, 'amount')}
                    />
                    {formErrors[`installment${index}Amount`] && (
                      <small style={{ color: 'red' }}>{formErrors[`installment${index}Amount`]}</small>
                    )}
                    <Form.Label style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
                      Due Date
                    </Form.Label>
                    <Form.Control
                      type="date"
                      value={formData.installments?.[index]?.dueDate || formattedDueDate}
                      onChange={(e) => handleInstallmentChange(e, index, 'dueDate')}
                    />
                    {formErrors[`installment${index}DueDate`] && (
                      <small style={{ color: 'red' }}>{formErrors[`installment${index}DueDate`]}</small>
                    )}
                    <hr />
                  </Form.Group>
                </Col>
              );
            })}
          </Row>
        </div>
      )}

      {/* <Button variant="primary" type="submit" style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
        Submit
      </Button> */}
    </Form> <hr></hr>
    <Button style={{fontWeight:"bold"}} variant='success' type="submit" onClick={(e)=>{handleSubmit(e)}} disabled={loading}>
        {loading ? <CircularProgress style={{color:"white"}} size={20} disableShrink /> : "Submit"}
      </Button>
        {/* <Button style={{fontWeight:"bold",marginLeft:"10px"}} variant="warning" onClick={handlePrint} type="button">
          Print
        </Button> */}
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>{setShowBilling(false);window.location.reload()}}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

{/* Staff Modal */}
      <Modal
      scrollable
        show={showStaff}
        onHide={()=>setShowStaff(false)}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}> Staff Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
       <center>
       <Row style={{textAlign:"center"}}>
      <Col xs={12} sm={6} md={6} lg={6}>
        <Card onClick={()=>{setShowStaffDetails(true);getStaffDetails()}} style={{ width: '13rem' }}>
          <Card.Body>
            <Card.Title style={{fontWeight:"bold",fontFamily:"initial"}}>Staff List</Card.Title> <hr/>
          </Card.Body>
        </Card>
      </Col>
      
      <Col xs={12} sm={6} md={6} lg={6}>
        <Card onClick={()=>setShowCreateInstructor(true)} style={{ width: '13rem' }}>
          <Card.Body>
            <Card.Title style={{fontWeight:"bold",fontFamily:"initial"}}>Create Instructor</Card.Title> <hr/>
          </Card.Body>
        </Card>
      </Col>
    </Row>
       </center>
        </Modal.Body>
        
      </Modal>

{/* Create Instructor Modal */}
<Modal
        show={showCreateInstructor}
        onHide={()=>setShowCreateInstructor(false)}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Create Instructor</Modal.Title>
        </Modal.Header>
        <Modal.Body>  
        <Form style={{ backgroundColor: "whitesmoke", padding: "20px", borderRadius: "10px" }} onSubmit={handleStaffSubmit}>
      <Row className="mb-3">
        <Form.Group as={Col} controlId="empId">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Employee ID</Form.Label>
          <Form.Control
            type="text"
            placeholder="Employee ID will be set automatically"
            name="empId"
            value={`QSA-EMP${staffCount + 1}`}  // Display dynamic empId based on staff count
            readOnly
          />
        </Form.Group>

        <Form.Group as={Col} controlId="empName">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Employee Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Employee Name"
            name="empName"
            value={StaffformData.empName}
            onChange={handleStaffChange}
          />
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="email">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter Email"
            name="email"
            value={StaffformData.email}
            onChange={handleStaffChange}
          />
        </Form.Group>

        <Form.Group as={Col} controlId="phone">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Phone Number</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Phone Number"
            name="phone"
            value={StaffformData.phone}
            onChange={handleStaffChange}
          />
        </Form.Group>
      </Row>

      <Form.Group className="mb-3" controlId="address">
        <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Address</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Enter Address"
          name="address"
          value={StaffformData.address}
          onChange={handleStaffChange}
        />
      </Form.Group>

      <Row className="mb-3">
  <Col md={6}>
    <Form.Group className="mb-3" controlId="type">
      <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Employee Type</Form.Label>
      <Form.Control
        as="select"
        name="type"
        value={StaffformData.type}
        onChange={handleStaffChange}
      >
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
      </Form.Control>
    </Form.Group>
  </Col>

  <Col md={6}>
    <Form.Group className="mb-3" controlId="userType">
      <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>User Type</Form.Label>
      <Form.Control
        as="select"
        name="usertype"
        value={StaffformData.usertype}
        onChange={handleStaffChange}
      >
        <option value="Staff">Staff</option>
        <option value="Admin">Admin</option>
      </Form.Control>
    </Form.Group>
  </Col>
</Row>


{staffloading ? (
            <CircularProgress style={{color:"green"}} />
          ) : (
            <Button style={{ fontWeight: "bold" }} variant="success" type="submit">
              Submit
            </Button>
          )}
    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>{setShowCreateInstructor(false);setStaffLoading(false)}}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Student Details Modal */}
<Modal
scrollable
        show={showCreateStudent}
        onHide={()=>setShowCreateStudent(false)}
        backdrop="static"
        keyboard={false}
        // style={{backgroundColor:"lightgray"}}
        size='lg'
      >
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Student Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <FormControl></FormControl>
          </Form.Group>
      {studentDetails ? (
        <Table responsive bordered hover>
          <tbody>
            {Object.entries(studentDetails)
              .filter(([key]) => key !== '_id' && key !== '__v' && key !== 'password')
              .map(([key, value], index) => (
                <tr key={index}>
                  <th
                    style={{
                      backgroundColor: 'aliceblue',
                      textAlign: 'center',
                    }}
                    className="text-capitalize"
                  >
                    {key}
                  </th>
                  <td style={{ backgroundColor: 'whitesmoke' }}>
                    {key === 'installments' ? (
                      value.length > 0 ? (
                        <Table style={{ border: '1px solid black' }} hover responsive bordered size="sm">
                          <thead>
                            <tr style={{ textAlign: 'center' }}>
                              <th>Installment No</th>
                              <th>Amount</th>
                              <th>Due Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {value.map((installment, installmentIndex) => (
                              <tr style={{ textAlign: 'center' }} key={installmentIndex}>
                                <td>{installment.installmentNo}</td>
                                <td>{installment.amount}</td>
                                <td>{new Date(installment.dueDate).toLocaleDateString()}</td>
                                <td>
                                  {showEditForm ? (
                                    <select
                                      value={installment.status}
                                      onChange={(e) =>
                                        handleInstallmentStatusChange(installmentIndex, e.target.value)
                                      }
                                    >
                                      <option value="Pending">Pending</option>
                                      <option value="Paid">Paid</option>
                                    </select>
                                  ) : (
                                    <span
                                      style={{
                                        fontWeight: 'bold',
                                        color:
                                          installment.status.toLowerCase() === 'pending'
                                            ? 'indianred'
                                            : 'green',
                                      }}
                                    >
                                      {installment.status}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      ) : (
                        <p className="text-muted">No installments available.</p>
                      )
                    ) : key === 'createdAt' ? (
                      new Date(value).toLocaleDateString() // Format createdAt as a date
                    ) : Array.isArray(value) ? (
                      value.join(', ') // Join array values with a comma
                    ) : showEditForm ? (
                      <Form.Control
                        type="text"
                        name={key}
                        value={editableDetails[key] || ''}
                        onChange={handleeditChange}
                        style={{ width: '100%' }}
                      />
                    ) : (
                      value // Render other fields as is
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </Table>
      ) : (
        <p className="text-muted">No student details available. Click "Fetch Student Details" to load.</p>
      )}

      {/* Edit Button */}
      {!showEditForm && (
        <Button style={{fontWeight:"bold"}} className="btn btn-primary" onClick={handleEditClick}>
          Edit
        </Button>
      )}

      {/* Save Button */}
      {showEditForm && (
        <Button style={{fontWeight:"bold"}}  className="btn btn-success" onClick={handleSaveClick}>
          Save
        </Button>
      )}
    </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>setShowCreateStudent(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

       {/* Students List Modal */}
<Modal
scrollable
        show={showStudents}
        onHide={()=>setShowStudents(false)}
        backdrop="static"
        keyboard={false}
        size='fullscreen'>
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Students List</Modal.Title>
        </Modal.Header>
        <Modal.Body>  
        <div>
      {/* Only show table if data is fetched */}
      {isDataFetched && (
        <>
          {/* Search Input */}
          <center>
          <Form.Group style={{margin:"10px",marginBottom:"20px",width:"300px",borderRadius:"50px",padding:"12px",backgroundColor:"lavender"}}>
            <Form.Control
              type="search"
              placeholder="Search by student name 🔍 "
              value={searchTerm}
              onChange={handleSearchChange}
              style={{padding:"8px"}}
            />
          </Form.Group>
          </center>

          {/* Table to display students */}
          <Table hover responsive bordered style={{ textAlign: 'center' }}>
            <thead>
              <tr>
                <th>Enrollment Number</th>
                <th>Name</th>
                <th>Course Title</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((item) => (
                <tr key={item._id}>
                  <td>{item.stdIdNo}</td>
                  <td>{item.name}</td>
                  <td>{item.courseTitle}</td>
                  <td>{item.email}</td>
                  <td>{item.phoneNo}</td>
                  <td
                    onClick={() => {
                      getStudentsDetailsofParticularId(item._id);
                      setShowCreateStudent(true);
                    }}
                  >
                    <img
                      onMouseMove={(e) => {
                        e.target.style.backgroundColor = 'lightblue';
                        e.target.style.padding = '7px';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = '';
                        e.target.style.padding = '5px';
                      }}
                      style={{
                        backgroundColor: 'lightgray',
                        padding: '5px',
                        border: '1.5px solid black',
                        borderRadius: '20px',
                      }}
                      src='./Images/eye.svg'
                      alt="View"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </>
      )}
    </div>
       
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>setShowStudents(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Create Class Room Modal */}
      <Modal
      scrollable
        show={showCreateClass}
        onHide={()=>setShowCreateClass(false)}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Create Class Room</Modal.Title>
        </Modal.Header>
        <Modal.Body>  
        <Form style={{ backgroundColor: "whitesmoke", padding: "20px", borderRadius: "10px" }} onSubmit={handleClassSubmit}>
      <Row className="mb-3">
        <Form.Group as={Col} controlId="classCode">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Class Code</Form.Label>
          <Form.Control
            type="text"
            name="classCode"
            value={classData.classCode}
            onChange={handleClassChange}
          />
        </Form.Group>

        <Form.Group as={Col} controlId="courseTitle">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Course Title</Form.Label>
          <Form.Control
            type="text"
            name="courseTitle"
            value={classData.courseTitle}
            onChange={handleClassChange}
          />
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group>
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Assign Instructor</Form.Label>
          <Form.Control
            as="select"
            name="instructor"
            value={classData.instructor}
            onChange={handleClassChange}
          >
            <option>Select Instructor</option>
            {staffDetails.map((item) => (
              <option key={item.id} value={JSON.stringify({empName: item.empName,empId: item.empId,id:item._id})}>
  {item.empName} ({item.empId})
</option>
            ))}
          </Form.Control>
          <hr />
        </Form.Group>
      </Row>

      <Row>
        <Form.Group as={Col} controlId="classTimings">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Class Timings</Form.Label>
          <Form.Control
            type="text"
            name="classTimings"
            value={classData.classTimings}
            onChange={handleClassChange}
          />
        </Form.Group>

        <Form.Group as={Col} controlId="classDuration">
          <Form.Label style={{ fontWeight: "bold", fontFamily: "serif" }}>Duration</Form.Label>
          <Form.Control
            type="text"
            name="classDuration"
            value={classData.classDuration}
            onChange={handleClassChange}
          />
        </Form.Group>
      </Row>
      <hr />
      <Button style={{ fontWeight: "bold" }} variant="success" type="submit">
        Submit
      </Button>
    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>setShowCreateClass(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Profile */}
      <Modal scrollable size='md' show={showProfile} onHide={()=>setShowProfile(false)}>
        <Modal.Header closeButton>
          <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <div className="d-flex justify-content-center mt-4">
          {userDetails && (
            <Card style={{ width: "28rem", boxShadow: "3px 4px 8px rgba(0,0,0,0.2)" }}>
               <Card.Body>
                <Card.Title style={{fontFamily:"serif",fontWeight:"bold",backgroundColor:"lightgray",border:"1px solid black",borderRadius:"20px",boxShadow:"3px 3px 3px 3px lightgray"}} className="text-center">{userDetails.empName}</Card.Title>
                <Table responsive bordered hover size="md">
                  <tbody>
                    <tr>
                      <th>Employee ID</th>
                      <td style={{color:"red"}}>{userDetails.empId}</td>
                    </tr>
                    <tr>
                      <th>Email</th>
                      <td style={{color:"blue"}}>{userDetails.email}</td>
                    </tr>
                    <tr>
                      <th>Phone</th>
                      <td style={{color:"blue"}}>{userDetails.phone}</td>
                    </tr>
                    <tr>
                      <th>Address</th>
                      <td style={{color:"blue"}}>{userDetails.address}</td>
                    </tr>
                    <tr>
                      <th>Type</th>
                      <td style={{color:"blue"}}>{userDetails.type}</td>
                    </tr>
                    <tr>
                      <th>User Type</th>
                      <td style={{color:"blue"}}>{userDetails.usertype}</td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </div>
        </Modal.Body>
        <Modal.Footer>
        <img onClick={()=>{navigate("/")}} onMouseMove={(e)=>{e.target.style.backgroundColor="indianred";e.target.style.border="1px solid black";e.target.style.boxShadow="3px 3px 3px gray"}} onMouseOut={(e)=>{e.target.style.backgroundColor="lightgray";e.target.style.border="0px solid black";e.target.style.boxShadow="0px 0px 0px "}} style={{width:"45px",padding:"10px",borderRadius:"30px",backgroundColor:"lightgray"}} src='./Images/logout.svg'></img>

        </Modal.Footer>
      </Modal>

      <Modal
      scrollable
        show={showAllAccounts}
        onHide={()=>setShowAllAccounts(false)}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Accounts</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Row style={{textAlign:"center"}}>
      <Col xs={12} sm={6} md={6} lg={6}>
        <Card onClick={()=>{setShowBills(true);getAllBills()}} style={{ width: '13rem' }}>
          <Card.Body>
            <Card.Title style={{fontWeight:"bold",fontFamily:"initial"}}>Bills</Card.Title> <hr/>
          </Card.Body>
        </Card>
      </Col>
      
      <Col xs={12} sm={6} md={6} lg={6}>
        <Card onClick={()=>setShowAccounts(true)} style={{ width: '13rem' }}>
          <Card.Body>
            <Card.Title style={{fontWeight:"bold",fontFamily:"initial"}}>Receipt Form</Card.Title> <hr/>
          </Card.Body>
        </Card>
      </Col>
    </Row>
    </Modal.Body>
      </Modal>

      {/* Accounts */}
      <Modal scrollable show={showAccounts} size='lg' onHide={()=> setShowAccounts(false)}>
        <Modal.Header closeButton>
          <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Billing Form</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Container>
      {/* <h4 className="text-center" style={{fontFamily:"serif",fontWeight:"bold"}} >Receipt Form</h4> <hr></hr> */}
      <Form
        style={{
          backgroundColor: "whitesmoke",
          padding: "30px",
          border: "1px solid black",
          borderRadius: "20px",
        }}
        ref={formRef}
      >
        <center>
          <img
            style={{ width: "50%", height: "7vh" }}
            src="./Images/logo.png"
            alt="Logo"
          />{" "}
          <br />
          <small>
            #11, 1stfloor(Above Unilet Store) P&T Colony 80fet Main Road, R T
            Nagar Bangalore 560032
          </small>{" "}
          <br />
          <small>
            <strong>PH:- 9743034376 / WhatsApp 9739204786</strong>{" "}
            <a
              href="http://quickstepblr.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.quickstepblr.com
            </a>{" "}
            <a
              href="https://quickstepenglishacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.quickstepenglishacademy.com
            </a>
          </small>
          <hr />
        </center>

        {/* Form Content */}
        <div>
         <span style={{backgroundColor:"gray",color:"white",padding:"7px",fontWeight:"bold",borderRadius:"10px"}}>Bill No : {billCount}</span>
          {/* Date Field */}
          <Row className="mb-3">
            <Col md={3}>
              <Form.Group controlId="date">
                <Form.Label style={{ fontWeight: "bold" }}>Date:</Form.Label>
                <Form.Control
                  type="date"
                  name="date"
                  value={billFormData.date}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="enrolmentNo">
                <Form.Label style={{ fontWeight: "bold" }}>
                  Enrolment No:
                </Form.Label>
                <Form.Control
                  type="text"
                  name="enrolmentNo"
                  value={billFormData.enrolmentNo}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="centre">
                <Form.Label style={{ fontWeight: "bold" }}>Centre:</Form.Label>
                <Form.Control
                  type="text"
                  name="centre"
                  value={billFormData.centre}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group controlId="name" className="mb-3">
            <Form.Label style={{ fontWeight: "bold" }}>Name:</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={billFormData.name}
              onChange={handleBillChange}
            />
          </Form.Group>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="receivedAmount">
                <Form.Label style={{ fontWeight: "bold" }}>
                  Received Amount (Rs):
                </Form.Label>
                <Form.Control
                  type="text"
                  name="receivedAmount"
                  value={billFormData.receivedAmount}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="receivedAmountWords">
                <Form.Label style={{ fontWeight: "bold" }}>
                  Amount in Words:
                </Form.Label>
                <Form.Control
                  type="text"
                  name="receivedAmountWords"
                  value={billFormData.receivedAmountWords}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group controlId="course" className="mb-3">
            <Form.Label style={{ fontWeight: "bold" }}>Course:</Form.Label>
            <Form.Control
              type="text"
              name="course"
              value={billFormData.course}
              onChange={handleBillChange}
            />
          </Form.Group>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="dueAmount">
                <Form.Label style={{ fontWeight: "bold" }}>
                  Due Amount:
                </Form.Label>
                <Form.Control
                  type="text"
                  name="dueAmount"
                  value={billFormData.dueAmount}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="dueDate">
                <Form.Label style={{ fontWeight: "bold" }}>
                  Due Date:
                </Form.Label>
                <Form.Control
                  type="date"
                  name="dueDate"
                  value={billFormData.dueDate}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={4}>
              <Form.Group controlId="chequeNo">
                <Form.Label style={{ fontWeight: "bold" }}>
                  Cheque No:
                </Form.Label>
                <Form.Control
                  type="text"
                  name="chequeNo"
                  value={billFormData.chequeNo}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="bank">
                <Form.Label style={{ fontWeight: "bold" }}>Bank:</Form.Label>
                <Form.Control
                  type="text"
                  name="bank"
                  value={billFormData.bank}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="branch">
                <Form.Label style={{ fontWeight: "bold" }}>Branch:</Form.Label>
                <Form.Control
                  type="text"
                  name="branch"
                  value={billFormData.branch}
                  onChange={handleBillChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <hr />
          <p>
            <strong>Note:</strong> Fee once paid will not be refunded.
          </p>
        </div>
      </Form>

     
      {/* Print Preview */}
      <div style={{display:"none"}} ref={printRef} >
      <center>

          <img
            style={{ width: "50%", height: "7vh" }}
            src="./Images/logo.png"
            alt="Logo"
          />{" "}
          <br />
          <small>
            #11, 1stfloor(Above Unilet Store) P&T Colony 80fet Main Road, R T
            Nagar Bangalore 560032
          </small>{" "}
          <br />
          <small>
            <strong>PH:- 9743034376 / WhatsApp 9739204786</strong>{" "}
            <a
              href="http://quickstepblr.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.quickstepblr.com
            </a>{" "}
            <a
              href="https://quickstepenglishacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.quickstepenglishacademy.com
            </a>
          </small>
          <hr />
        </center>
        <Table  bordered responsive>
          <tbody>
            <tr>
              <td><strong>Bill No:</strong></td>
              <td>{billCount}</td>
            </tr>
            <tr>
              <td><strong>Date:</strong></td>
              <td>{billFormData.date}</td>
            </tr>
            <tr>
              <td><strong>Enrolment No:</strong></td>
              <td>{billFormData.enrolmentNo}</td>
            </tr>
            <tr>
              <td><strong>Centre:</strong></td>
              <td>{billFormData.centre}</td>
            </tr>
            <tr>
              <td><strong>Name:</strong></td>
              <td>{billFormData.name}</td>
            </tr>
            <tr>
              <td><strong>Course:</strong></td>
              <td>{billFormData.course}</td>
            </tr>
            <tr>
              <td><strong>Received Amount:</strong></td>
              <td>{billFormData.receivedAmount} ({billFormData.receivedAmountWords})</td>
            </tr>
            <tr>
              <td><strong>Due Amount:</strong></td>
              <td>{billFormData.dueAmount}</td>
            </tr>
            <tr>
              <td><strong>Due Date:</strong></td>
              <td>{billFormData.dueDate}</td>
            </tr>
            <tr>
              <td><strong>Cheque No:</strong></td>
              <td>{billFormData.chequeNo}</td>
            </tr>
            <tr>
              <td><strong>Bank:</strong></td>
              <td>{billFormData.bank}</td>
            </tr>
            <tr>
              <td><strong>Branch:</strong></td>
              <td>{billFormData.branch}</td>
            </tr>
          </tbody>
        </Table>
        <small>        <strong>Note:</strong> Fee once paid will not be refunded        </small> <br></br>
<img style={{width:"130px",marginLeft:"50px"}} src='./Images/bg.png'></img>
      </div>
   <div style={{marginTop:"20px"}}>
   <Button onClick={()=> handleSubmitReceipt(billFormData)}         style={{ marginLeft: "20px",fontWeight:"bold" }}
 variant="success" type="submit">
         {isloading ? (
            <CircularProgress style={{color:"white"}} />
          ) : (
              "Submit"
          )}
        </Button>
         {/* Print Button */}
         {/* <Button  style={{ marginLeft: "20px",fontWeight:"bold" }} variant="primary" onClick={handlePrint}>
        Print Form
      </Button> */}

   </div>

    </Container>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" style={{fontWeight:"bold"}} onClick={()=> setShowAccounts(false)}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>
{/* Staff Details Modal */}
<Modal scrollable size='fullscreen' show={showStaffDetails} onHide={()=>setShowStaffDetails(false)}>
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Staff Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <div>
      {/* Search Input */}
      <Form.Group controlId="searchStaff">
        <Form.Control
          type="text"
          placeholder="Search by name... 🔍 "
          value={searchStaffDetails}
          onChange={handleSearchStaff}
          style={{ marginBottom: "10px", width: "300px",border:"2px solid black",padding:"8px" }}
        />
      </Form.Group> <hr/>

      {/* Staff Table */}
      <Table bordered hover responsive>
        <thead className="thead-dark">
          <tr style={{ textAlign: "center" }}>
            <th>Sno</th>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredStaffDetails.length > 0 ? (
            filteredStaffDetails.map((item, index) => (
              <tr key={item._id}>
                <td style={{ textAlign: "center" }}>{index + 1}</td>
                <td style={{ textAlign: "center" }}>{item.empId}</td>

                {/* Editable Fields */}
                <td style={{ textAlign: "center" }}>
                  {editingRow === item._id ? (
                    <Form.Control
                      type="text"
                      value={editedData.empName}
                      onChange={(e) => handleStafChange(e, "empName")}
                    />
                  ) : (
                    item.empName
                  )}
                </td>

                <td style={{ textAlign: "center" }}>{item.email}</td>

                <td style={{ textAlign: "center" }}>
                  {editingRow === item._id ? (
                    <Form.Control
                      type="text"
                      value={editedData.phone}
                      onChange={(e) => handleStafChange(e, "phone")}
                    />
                  ) : (
                    item.phone
                  )}
                </td>

                <td>
                  {editingRow === item._id ? (
                    <Form.Control
                      type="text"
                      value={editedData.address}
                      onChange={(e) => handleStafChange(e, "address")}
                    />
                  ) : (
                    item.address
                  )}
                </td>

                <td style={{ textAlign: "center" }}>
                  {editingRow === item._id ? (
                    <Form.Control
                      as="select"
                      value={editedData.type}
                      onChange={(e) => handleStafChange(e, "type")}
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                    </Form.Control>
                  ) : (
                    item.type
                  )}
                </td>

                {/* Action Buttons */}
                <td style={{ textAlign: "center" }}>
                  {editingRow === item._id ? (
                    <Button
                      style={{ fontWeight: "bold" }}
                      variant="success"
                      size="sm"
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                  ) : (
                    <Button
                      style={{ fontWeight: "bold" }}
                      variant="warning"
                      size="sm"
                      onClick={() => handleEditStaffClick(item)}
                    >
                      Edit
                    </Button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                No staff data available
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>setShowStaffDetails(false)}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>
{/* All Bills Modal */}
      <Modal scrollable size='fullscreen' show={showBills} onHide={()=> setShowBills(false)}>
        <Modal.Header closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Bills</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Form.Group controlId="searchStaff">
        <Form.Control
          type="text"
          placeholder="Search by Enrollment No... 🔍 "
          value={searchBillDetails}
          onChange={handleSearchBill}
          style={{ marginBottom: "10px", width: "300px",border:"2px solid black",padding:"8px" }}
        />
      </Form.Group> <hr/>
        <Table style={{ textAlign: "center" }} bordered responsive>
        <thead>
          <tr>
            <th>Bill No</th>
            <th>Date</th>
            <th>Enrolment No</th>
            <th>Centre</th>
            <th>Name</th>
            <th>Course</th>
            <th>Received Amount</th>
            <th>Due Amount</th>
            <th>Due Date</th>
            <th>Cheque No</th>
            <th>Bank</th>
            <th>Branch</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredBillDetails.map((item, index) => (
            <tr key={index}>
              <td>{item.billNo}</td>
              <td>{new Date(item.date).toLocaleDateString()}</td>
              <td>{item.enrolmentNo}</td>
              <td>{item.centre}</td>
              <td>{item.name}</td>
              <td>{item.course}</td>
              <td>{item.receivedAmount}</td>
              <td>{item.dueAmount}</td>
              <td>{new Date(item.dueDate).toLocaleDateString()}</td>
              <td>{item.chequeNo}</td>
              <td>{item.bank}</td>
              <td>{item.branch}</td>
              <td> 
                <img onClick={()=>{setShowCopyBill(true);getBillDetails(item._id)}} onMouseOut={(e)=>{e.target.style.backgroundColor="lightblue";e.target.style.padding="5px"}} onMouseMove={(e)=>{e.target.style.backgroundColor="lightgray";e.target.style.padding="7px"}} style={{backgroundColor:"lightblue",padding:"5px",border:"0.5px solid black",borderRadius:"50px"}} src='./Images/eye.svg'></img>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Print Section */}
      {selectedBill && (
        <div style={{ display: "none" }} ref={printCopyRef}>
          <center>
            <img
              style={{ width: "50%", height: "7vh" }}
              src="./Images/logo.png"
              alt="Logo"
            />
            <br />
            <small>
              #11, 1st floor (Above Unilet Store) P&T Colony, 80 Feet Main Road, RT Nagar, Bangalore - 560032
            </small>
            <br />
            <small>
              <strong>PH: 9743034376 / WhatsApp 9739204786</strong>{" "}
              <a href="http://quickstepblr.com/" target="_blank" rel="noopener noreferrer">
                www.quickstepblr.com
              </a>{" "}
              <a href="https://quickstepenglishacademy.com/" target="_blank" rel="noopener noreferrer">
                www.quickstepenglishacademy.com
              </a>
            </small>
            <hr />
          </center>

          <Table bordered responsive>
            <tbody>
              <tr>
                <td><strong>Bill No:</strong></td>
                <td>{selectedBill.billNo}</td>
              </tr>
              <tr>
                <td><strong>Date:</strong></td>
                <td>{new Date(selectedBill.date).toLocaleDateString()}</td>
              </tr>
              <tr>
                <td><strong>Enrolment No:</strong></td>
                <td>{selectedBill.enrolmentNo}</td>
              </tr>
              <tr>
                <td><strong>Centre:</strong></td>
                <td>{selectedBill.centre}</td>
              </tr>
              <tr>
                <td><strong>Name:</strong></td>
                <td>{selectedBill.name}</td>
              </tr>
              <tr>
                <td><strong>Course:</strong></td>
                <td>{selectedBill.course}</td>
              </tr>
              <tr>
                <td><strong>Received Amount:</strong></td>
                <td>{selectedBill.receivedAmount}</td>
              </tr>
              <tr>
                <td><strong>Due Amount:</strong></td>
                <td>{selectedBill.dueAmount}</td>
              </tr>
              <tr>
                <td><strong>Due Date:</strong></td>
                <td>{new Date(selectedBill.dueDate).toLocaleDateString()}</td>
              </tr>
              <tr>
                <td><strong>Cheque No:</strong></td>
                <td>{selectedBill.chequeNo}</td>
              </tr>
              <tr>
                <td><strong>Bank:</strong></td>
                <td>{selectedBill.bank}</td>
              </tr>
              <tr>
                <td><strong>Branch:</strong></td>
                <td>{selectedBill.branch}</td>
              </tr>
            </tbody>
          </Table>

          <small><strong>Note:</strong> Fee once paid will not be refunded.</small>
          <br />
          <img style={{ width: "130px", marginLeft: "50px" }} src="./Images/bg.png" alt="Background" />
        </div>
      )}
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=> setShowBills(false)}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>
      {/* Single Bill Modal */}
      <Modal scrollable size='lg' show={showCopyBill} onHide={()=>setShowCopyBill(false)}>
        <Modal.Header  closeButton>
        <Modal.Title style={{fontFamily:"serif",fontWeight:"bold"}}>Bill Copy</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{padding:"40px",backgroundColor:"lightyellow"}} >
        <div ref={tableRef}>
        <Table style={{ border: "0.5px solid black" }} hover responsive bordered>
          <tbody>
            {Array.isArray(billDetails) && billDetails.length > 0 ? (
              billDetails.map((item, index) => (
                <React.Fragment key={index}>
                  <tr>
                    <th>Bill No</th>
                    <td>{item.billNo}</td>
                  </tr>
                  <tr>
                    <th>Bill Date</th>
                    <td>{new Date(item.date).toLocaleDateString()}</td>
                  </tr>
                  <tr>
                    <th>Name</th>
                    <td>{item.name}</td>
                  </tr>
                  <tr>
                    <th>Enrollment No</th>
                    <td>{item.enrolmentNo}</td>
                  </tr>
                  <tr>
                    <th>Course</th>
                    <td>{item.course}</td>
                  </tr>
                  <tr>
                    <th>Center</th>
                    <td>{item.centre}</td>
                  </tr>
                  <tr>
                    <th>Received Amount</th>
                    <td>{item.receivedAmount} ({item.receivedAmountWords})</td>
                  </tr>
                  <tr>
                    <th>Due Amount</th>
                    <td>{item.dueAmount}</td>
                  </tr>
                  <tr>
                    <th>Due Date</th>
                    <td>{new Date(item.dueDate).toLocaleDateString()}</td>
                  </tr>
                  <tr>
                    <th>Cheque No</th>
                    <td>{item.chequeNo}</td>
                  </tr>
                  <tr>
                    <th>Bank</th>
                    <td>{item.bank}</td>
                  </tr>
                  <tr>
                    <th>Branch</th>
                    <td>{item.branch}</td>
                  </tr>
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan="2" style={{ textAlign: "center" }}>No Bill Details Found</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
        <Button onClick={handleCopyPrint} style={{fontWeight:"bold"}} variant='secondary'>Print Copy</Button>
        </Modal.Body>
        <Modal.Footer>
          <Button style={{fontWeight:"bold"}} variant="danger" onClick={()=>setShowCopyBill(false)}>
            Close
          </Button>
         
        </Modal.Footer>
      </Modal>

    </div>
  )
}

export default TopNav