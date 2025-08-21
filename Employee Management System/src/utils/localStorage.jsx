const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Prepare Sales Report",
        "taskDescription": "Compile and analyze sales data for Q1.",
        "taskDate": "2025-08-15",
        "category": "Sales"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Client Meeting",
        "taskDescription": "Discuss project updates with the client.",
        "taskDate": "2025-08-20",
        "category": "Meetings"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Update CRM",
        "taskDescription": "Add new leads and update existing client information.",
        "taskDate": "2025-08-14",
        "category": "CRM"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Kavya",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Fix Login Bug",
        "taskDescription": "Resolve authentication issue on the company website.",
        "taskDate": "2025-08-13",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "API Documentation",
        "taskDescription": "Create detailed docs for new API endpoints.",
        "taskDate": "2025-08-19",
        "category": "Documentation"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Code Review",
        "taskDescription": "Review pull requests from team members.",
        "taskDate": "2025-08-18",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Optimize Database",
        "taskDescription": "Improve database query performance.",
        "taskDate": "2025-08-17",
        "category": "Database"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Anamika",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Market Research",
        "taskDescription": "Gather competitor analysis data.",
        "taskDate": "2025-08-21",
        "category": "Research"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Prepare Presentation",
        "taskDescription": "Create slides for the annual meeting.",
        "taskDate": "2025-08-25",
        "category": "Presentation"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Update Social Media",
        "taskDescription": "Post weekly company updates on LinkedIn.",
        "taskDate": "2025-08-12",
        "category": "Marketing"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Inventory Check",
        "taskDescription": "Verify stock levels in the warehouse.",
        "taskDate": "2025-08-16",
        "category": "Inventory"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Supplier Follow-up",
        "taskDescription": "Call suppliers for shipment updates.",
        "taskDate": "2025-08-15",
        "category": "Supplies"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Update Pricing List",
        "taskDescription": "Adjust product prices for new quarter.",
        "taskDate": "2025-08-19",
        "category": "Pricing"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Warehouse Audit",
        "taskDescription": "Check compliance with safety standards.",
        "taskDate": "2025-08-22",
        "category": "Audit"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Priya",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 2,
      "failed": 1
    },
    "tasks": [
      {
     "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Customer Feedback Review",
        "taskDescription": "Analyze and summarize customer feedback.",
        "taskDate": "2025-08-20",
        "category": "Customer Service"
      },
      {
     "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Onboarding New Employee",
        "taskDescription": "Assist in training and orientation.",
        "taskDate": "2025-08-23",
        "category": "HR"
      },
      {
       "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Email Campaign",
        "taskDescription": "Launch promotional email campaign.",
        "taskDate": "2025-08-14",
        "category": "Marketing"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Policy Update",
        "taskDescription": "Review and update internal company policies.",
        "taskDate": "2025-08-21",
        "category": "Management"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Security Audit",
        "taskDescription": "Check IT systems for security vulnerabilities.",
        "taskDate": "2025-08-18",
        "category": "Security"
      }
    ]
  }
]

const admin = [
  {
    "id": 1,
    "firstName": "Hussain",
    "email": "admin@example.com",
    "password": "123"
  }
]




export const setLocalStorage = () => {
    
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))    
}
export function getLocalStorage(){
   let admin = JSON.parse(localStorage.getItem('admin'))
   let employees = JSON.parse(localStorage.getItem('employees'))
   
   return {admin,employees}
}

// useEffect(() => {
//     getLocalStorage();
//   })