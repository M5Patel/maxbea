import { Card, CardContent, CardMedia, Typography, Button, Box } from "@mui/material";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useWishlist } from "../../context/WishlistContext";

export default function ProductCard({ product }) {
  const { addToWishlist } = useWishlist();

  return (
    <motion.div whileHover={{ scale: 1.05 }}>
      <Card
        sx={{
          background: "#020617",
          color: "white",
          borderRadius: 3,
          boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* IMAGE */}
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{
            height: 220,
            objectFit: "contain",
            p: 2,
            background: "#0f172a",
          }}
        />

        {/* CONTENT */}
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" noWrap>
            {product.title}
          </Typography>

          <Typography sx={{ color: "gray", mt: 1 }}>
            ${product.price}
          </Typography>
        </CardContent>

        {/* ACTIONS */}
        <Box sx={{ p: 2, display: "flex", gap: 1 }}>
          <Button
            component={Link}
            to={`/products/${product.id}`}
            variant="contained"
            fullWidth
            sx={{
              background: "linear-gradient(to right, #6366f1, #a855f7)",
            }}
          >
            View
          </Button>

          <Button
            variant="outlined"
            color="secondary"
            onClick={() => addToWishlist(product)}
          >
            <FavoriteBorderIcon />
          </Button>
        </Box>
      </Card>
    </motion.div>
  );
}
