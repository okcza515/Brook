import {useForm, Controller} from "react-hook-form";
import React from "react";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "../common/Input";
import {Label} from "../common/Label";
import {Button} from "../common/Button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../common/Select";
import {format} from "date-fns";

const genderList = ["male", "female"];
const MAX_FILE_SIZE = 5000000;
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const patientRegister = z.object({
  hn: z.string().min(1, "hn require."),
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  birthDate: z
    .string()
    .min(1, {message: "Date of birth is required."})
    .transform((v) => format(v, "yyyy-MM-dd"))
    .pipe(z.string().date()),
  gender: z.enum(genderList, {
    errorMap: () => ({
      message: "Gender is required and must be one of the specified values.",
    }),
  }),
  email: z.string().min(1, "Email is required.").email("Email must be valid."),
  telephoneNum: z
    .string()
    .min(10, "Phone number must be at least 10 digits.")
    .regex(/^\d+$/, "Phone number must contain only digits."),
  image: z
    .instanceof(File)
    .refine((file) => file?.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
      "Only .jpg, .jpeg, .png and .webp formats are supported."
    ),
});

export default function PatientRegisterForm() {
  const {handleSubmit, control} = useForm({
    resolver: zodResolver(patientRegister),
    defaultValues: {
      hn: "",
      firstName: "",
      lastName: "",
      birthDate: "",
      gender: "",
      email: "",
      telephoneNum: "",
      image: "",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        control={control}
        name="hn"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="HN">HN:</Label>
              <Input id="HN" {...field} placeholder="Enter HN" />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="firstName"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="firstName">First Name:</Label>
              <Input id="firstName" {...field} placeholder="Enter first name" />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="lastName"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="lastName">Last name:</Label>
              <Input id="lastName" {...field} placeholder="Enter last name" />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="birthDate"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="birthDate">Date of birth:</Label>
              <Input id="birthDate" {...field} placeholder="" type="date" />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="gender"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="gender">gender</Label>
              <Select
                onValueChange={(value) => {
                  field.onChange(value);
                }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent ref={field.ref}>
                  {genderList.map((gender) => {
                    return (
                      <SelectItem value={gender} key={gender}>
                        {gender}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="email"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="email">Enter email:</Label>
              <Input id="email" {...field} placeholder="email" type="email" />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="telephoneNum"
        render={({field, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="telephoneNum">Telephone Number:</Label>
              <Input
                id="telephoneNum"
                {...field}
                placeholder="telephone"
                type="tel"
              />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="image"
        render={({field: {value, onChange, ...field}, fieldState: {error}}) => {
          return (
            <div>
              <Label htmlFor="image">Image:</Label>
              <input
                {...field}
                id="image"
                accept={ACCEPTED_IMAGE_TYPES.join(", ")}
                value={value?.fileName}
                type="file"
                onChange={(event) => {
                  onChange(event.target.files[0]);
                }}
              />
              <div>{error ? error.message : ""}</div>
            </div>
          );
        }}
      />

      <Button type="submit">Submit</Button>
    </form>
  );
}
