import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

export interface AdminTableColumn<T> {
  key: keyof T;
  title: string;
}

interface AdminTableProps<T> {
  caption?: string;
  columns: AdminTableColumn<T>[];
  rows: T[];
}

export default function AdminTable<T>(props: AdminTableProps<T>) {
  return (
    <Table>
      {/* <TableCaption>{props.caption}</TableCaption> */}
      <TableHeader>
        <TableRow>
          {props.columns.map((column, index) => (
            <TableHead key={index}>{column.title}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.rows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {props.columns.map((column) => (
              <TableCell key={String(column.key)}>
                {String(row[column.key] ?? "")}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
