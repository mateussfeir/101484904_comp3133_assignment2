const User = require('../models/User');
const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');

const resolvers = {
  Query: {
    getAllEmployees: async () => {
      try {
        return await Employee.find().sort({ createdAt: -1 });
      } catch (error) {
        throw new Error('Failed to fetch employees: ' + error.message);
      }
    },

    getEmployeeById: async (_, { id }) => {
      try {
        return await Employee.findById(id);
      } catch (error) {
        throw new Error('Failed to fetch employee: ' + error.message);
      }
    },

    searchEmployees: async (_, { department, position }) => {
      try {
        const query = {};
        if (department) query.department = department;
        if (position) query.position = position;
        return await Employee.find(query).sort({ createdAt: -1 });
      } catch (error) {
        throw new Error('Failed to search employees: ' + error.message);
      }
    }
  },

  Mutation: {
    signup: async (_, { username, email, password }) => {
      try {
        // Check if user exists
        const existingUser = await User.findOne({
          $or: [{ email }, { username }]
        });

        if (existingUser) {
          throw new Error('User already exists');
        }

        // Create new user
        const user = new User({ username, email, password });
        await user.save();

        // Generate token
        const token = jwt.sign(
          { id: user._id, email: user.email, username: user.username },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );

        return {
          token,
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            createdAt: user.createdAt
          }
        };
      } catch (error) {
        throw new Error('Signup failed: ' + error.message);
      }
    },

    login: async (_, { email, password }) => {
      try {
        // Find user
        const user = await User.findOne({ email });

        if (!user) {
          throw new Error('User not found');
        }

        // Compare password
        const isValidPassword = await user.comparePassword(password);

        if (!isValidPassword) {
          throw new Error('Invalid password');
        }

        // Generate token
        const token = jwt.sign(
          { id: user._id, email: user.email, username: user.username },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );

        return {
          token,
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            createdAt: user.createdAt
          }
        };
      } catch (error) {
        throw new Error('Login failed: ' + error.message);
      }
    },

    addEmployee: async (_, {
      firstName,
      lastName,
      email,
      gender,
      salary,
      department,
      position,
      profilePicture
    }) => {
      try {
        // Check if email exists
        const existingEmployee = await Employee.findOne({ email });
        if (existingEmployee) {
          throw new Error('Employee with this email already exists');
        }

        const employee = new Employee({
          firstName,
          lastName,
          email,
          gender,
          salary,
          department,
          position,
          profilePicture: profilePicture || null
        });

        await employee.save();
        return employee;
      } catch (error) {
        throw new Error('Failed to add employee: ' + error.message);
      }
    },

    updateEmployee: async (_, { id, ...updates }) => {
      try {
        // Check if email is being updated and already exists
        if (updates.email) {
          const existingEmployee = await Employee.findOne({
            email: updates.email,
            _id: { $ne: id }
          });
          if (existingEmployee) {
            throw new Error('Email already in use');
          }
        }

        updates.updatedAt = new Date();
        const employee = await Employee.findByIdAndUpdate(
          id,
          updates,
          { new: true }
        );

        if (!employee) {
          throw new Error('Employee not found');
        }

        return employee;
      } catch (error) {
        throw new Error('Failed to update employee: ' + error.message);
      }
    },

    deleteEmployee: async (_, { id }) => {
      try {
        const employee = await Employee.findByIdAndDelete(id);
        if (!employee) {
          throw new Error('Employee not found');
        }
        return true;
      } catch (error) {
        throw new Error('Failed to delete employee: ' + error.message);
      }
    }
  }
};

module.exports = resolvers;
