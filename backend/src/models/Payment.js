import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Payment = sequelize.define("Payment", {
  date: { 
    type: DataTypes.DATE, 
    allowNull: false 
  },
  customerName: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  amount: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  status: { 
    type: DataTypes.ENUM("pending", "paid", "failed"), 
    defaultValue: "pending" 
  },
  tripayRef: { 
    type: DataTypes.STRING, 
    allowNull: true, 
    unique: true 
  },
  method: { 
    type: DataTypes.STRING, 
    allowNull: true 
  }
});



export default Payment;
