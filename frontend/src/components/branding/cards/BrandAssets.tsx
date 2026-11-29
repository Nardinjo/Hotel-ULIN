import { Card, CardContent, Typography, Stack, Box } from "@mui/material";
import { useDropzone } from "react-dropzone";

type Props = {
  title: string;
  accept: Record<string, string[]>;
  file: File | null;
  onDrop: (file: File) => void;
};

export default function BrandAssets({
  title,
  accept,
  file,
  onDrop,
}: Props) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    accept,
    onDrop: (files) => {
      if (files.length > 0) {
        onDrop(files[0]);
      }
    },
  });

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography fontWeight={700} mb={2}>
          {title}
        </Typography>

        <Box
          {...getRootProps()}
          sx={{
            border: "2px dashed #bdbdbd",
            borderRadius: 2,
            p: 4,
            textAlign: "center",
            cursor: "pointer",
            bgcolor: isDragActive ? "#f5f5f5" : "transparent",
          }}
        >
          <input {...getInputProps()} />

          <Typography variant="body2">
            {isDragActive
              ? "Drop file here..."
              : "Drag & drop or click to select"}
          </Typography>

          {file && (
            <Stack mt={2}>
              <Typography color="primary" fontWeight={600}>
                {file.name}
              </Typography>
            </Stack>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}