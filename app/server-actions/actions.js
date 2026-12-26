"use server";
import { auth } from "@clerk/nextjs/server";

const API = process.env.API_URL ?? "https://meep-app-api.onrender.com/api/v1";


// Define a function to check the internet connection
export async function checkInternet() {
  try {
    const response = await fetch(`${API}/class`);
    if (response.ok) {
      return true;
    } else {
      return false
    }
  } catch (error) {
    return false;
  }
}

// a function that gets all the tutors
export async function getAllTutors() {
  try {
    const response = await fetch(`${API}/tutor/`);

    const data = await response.json();
      
    return {data};
  } catch (error) {
    console.error("Error getting user progress:", error);
  }
}

// a function that gets a tutor by Id
export async function getTutorById(tutorId) {
  try {
    const response = await fetch(`${API}/tutor/${tutorId}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error getting user progress:", error);
  }
}

// a function that gets a subject by Id
export async function getSubjectById(subjectId) {
  try {
    const response = await fetch(`${API}/subject/${subjectId}`);

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error getting user progress:", error);
  }
}

// a function that gets a subtopic by Id
export async function getSubtopicById(subtopicId) {
  console.log(subtopicId);
  try {
    const response = await fetch(`${API}/subtopics/${subtopicId}`);

    const data = await response.json();
    console.log(data)
    return data;
  } catch (error) {
    console.error("Error getting user progress:", error);
  }
}

// a function that gets a topic by Id
export async function getTopicById(topicId) {
  try {
    const response = await fetch(`${API}/topic/${topicId}`);

    const data = await response.json();
    console.log(data); // display topic data
    return data;
  } catch (error) {
    console.error("Error getting user progress:", error);
  }
}

// write a function that gets a form 4 class
export async function getForm4class() {
  const form4ClassId = "666bbcfd0ddf861bc3606b04";

  try {
    const response = await fetch(`${API}/class/${form4ClassId}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error getting form 4 subjects : ", error);
  }
}

// write a function that gets a form 3 class
export async function getForm3class() {
  const form3ClassId = "666bbd7b0ddf861bc3606b09";

  try {
    const response = await fetch(`${API}/class/${form3ClassId}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error getting form 4 subjects : ", error);
  }
}

// Function to post a comment
export async function postComment(commentData) {
  await auth.protect();
  try {
    const response = await fetch(`${API}/tut/feedback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commentData),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error posting comment:", error);
    throw error;
  }
}

// Function to get customer feedback by tutor ID
export async function getCustomerFeedbackByTutorId(tutorId) {
  try {
    const response = await fetch(`${API}/tut/feedback/customer/${tutorId}`);
    
    const data = await response.json();
    // console.log(data);
    return data;
  
  } catch (error) {
    console.error("Error getting customer feedback by tutor ID:", error);
    throw error;
  }
}

// Function to get subject by class ID and subject name
export async function getSubjectWithSubtopics(classId, subjectName) {
  try {
    const response = await fetch(`${API}/subject/${classId}/${subjectName}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error getting subject with subtopics:", error);
  }
}


// Function to get a test
export async function getTestById(testId) {
  try {
    const response = await fetch(`${API}/test/${testId}`);
    
    const data = await response.json();
    
    return {data};
  
  } catch (error) {
    console.error("Error in getting test by id:", error);
    throw error;
  }
}

// Function to post student data
export async function postStudentData(user) {
  await auth.protect();
  console.log("called and username is " + user.username);
  const studentData = {
    stripe_student_id: user.id,
    username: user.username,
    firstname: user.firstName,
    lastname: user.lastName,
  };

  try {
    const response = await fetch(`${API}/student`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    });

    const data = await response.json();

    if (data.error) {
      console.log(data);
    } else {
       // do nothing
    }
    return data;
  } catch (error) {
    console.error("Error posting student data:", error);
    throw error;
  }
}

// function to post student responses
export async function postStudentResponse(responseData) {
  await auth.protect();
  try {
      const response = await fetch(`${API}/student_test_response`, {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(responseData),
      });

      const data = await response.json();
      console.log(data);
      return data;
  } catch (error) {
      console.error("Error posting student response:", error);
  }
}

// Function to get test score
export async function getTestScore(studentId, testId) {
  try {
    const url = `${API}/test_score/${studentId}/test/${testId}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error getting test score:", error);
    throw error;
  }
}

// Function to post payment data
// Payments are not built yet: every topic is open.
export async function postPayment() {}
export async function updatePayment() {}
export async function getPayment() {
  return { isPaidFor: true };
}
