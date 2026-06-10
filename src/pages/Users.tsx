import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  collection,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../config/firebase";

type User = {
  id: string;
  name?: string;
  email?: string;
  role?: string;
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));

      const data: User[] = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "users", id));
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleEditOpen = (user: User) => {
    setEditUser(user);
    setOpen(true);
  };

  const handleUpdate = async () => {
    if (!editUser) return;

    try {
      const userRef = doc(db, "users", editUser.id);

      await updateDoc(userRef, {
        name: editUser.name,
        role: editUser.role,
      });

      setUsers((prev) =>
        prev.map((u) => (u.id === editUser.id ? editUser : u))
      );

      setOpen(false);
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  if (loading) {
    return (
      <Typography sx={{ ml: "250px", p: 3 }}>
        Loading users...
      </Typography>
    );
  }

  return (
    <Box
      p={3}
      sx={{
        ml: "250px", // ✅ IMPORTANT: prevents sidebar overlap
        boxSizing: "border-box",
      }}
    >
      <Typography variant="h4" fontWeight="bold" mb={3}>
        👥 Users Management
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Role</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name || "No Name"}</TableCell>
                <TableCell>{user.email}</TableCell>

                <TableCell>
                  <Chip
                    label={user.role || "user"}
                    color={user.role === "admin" ? "success" : "primary"}
                    size="small"
                  />
                </TableCell>

                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleEditOpen(user)}
                    sx={{ mr: 1 }}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* EDIT DIALOG */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit User</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            margin="dense"
            label="Name"
            value={editUser?.name || ""}
            onChange={(e) =>
              setEditUser((prev) =>
                prev ? { ...prev, name: e.target.value } : prev
              )
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Role"
            value={editUser?.role || ""}
            onChange={(e) =>
              setEditUser((prev) =>
                prev ? { ...prev, role: e.target.value } : prev
              )
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}