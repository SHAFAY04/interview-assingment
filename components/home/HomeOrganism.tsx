"use client"
import Card from '@/components/common/Card'
import SecondaryHeading from '@/components/common/SecondaryHeading'
import DashboardOrganism from '@/components/dashboard/DashboardOrganism'
import React, { useEffect, useState } from 'react'
import Text from '@/components/common/Text'
import TextField from '@/components/common/TextField'
import Button from '@/components/common/Button'
import { PlusIcon, Upload } from 'lucide-react'
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material"
import { fieldTypes } from '@/components/common/store'


export default function page() {

  let [formName, setFormName] = useState('')
  let [fieldType, setFieldType] = useState<fieldTypes>('Text')
  let [fieldLabel, setFieldLabel] = useState('')
  let [fieldName, setFieldName] = useState('')
  let [fieldPlaceholder, setFieldPlaceholder] = useState('')
  let [fieldDefaultValue, setFieldDefaultValue] = useState('')
  let [fieldRequired, setFieldRequired] = useState(false)
  let [fieldValidationRule, setFieldValidationRule] = useState('')
  const [Err, setErr] = useState<string | null>(null)
  let [fieldCount, setFieldCount] = useState(0)

  //to pass into the button's Onclick
  let incrementFieldCount = () => setFieldCount(fieldCount + 1)

  useEffect(() => {

    if (formName == "") {
      setErr("Form name cant be empty!")
    }

  }, [formName, fieldCount])


  return <>
    <Card variant='primary'>
      <SecondaryHeading text='Form Builder' />
      <Text classname='mb-14' text='design your forms according to your needs!' />

      {/*FIRST FORM NAME CARD */}
      <Card variant='secondary'>
        <div className='flex flex-row space-x-3'>
          <Text classname='mt-3' text='Enter your Form name:' />
          <TextField onTextChange={setFormName} onChangeErrorReset={setErr} val='Form name here!' />
        </div>
      </Card>
      {/*DYNAMICALLY PRODUCED FORM FIELD CARDS */}
      {Array.from({ length: fieldCount }).map((_, index) => (
        <Card key={index} variant="secondary">
          <div className="flex flex-row space-x-5">
            <Text classname="" text="Choose a field:" />
            {/* material ui dropdown here */}
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Field Type</InputLabel>

              <Select
                label="Field Type"
                defaultValue=""
                onChange={(e) => setFieldType(e.target.value as fieldTypes)}
              >
                <MenuItem value="text">Text</MenuItem>
                <MenuItem value="email">Email</MenuItem>
                <MenuItem value="password">Password</MenuItem>
                <MenuItem value="textarea">Text Area</MenuItem>
                <MenuItem value="date">Date</MenuItem>
                <MenuItem value="datetime">Date Time</MenuItem>
                <MenuItem value="dropdown">Dropdown</MenuItem>
                <MenuItem value="checkbox">Checkbox</MenuItem>
                <MenuItem value="radio">Radio Group</MenuItem>
                <MenuItem value="toggle">Toggle</MenuItem>
              </Select>
            </FormControl>
            {/* Field required dropdown */}
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Required</InputLabel>

              <Select
                value={fieldRequired}
                label="Required"
                onChange={(e) => setFieldRequired(e.target.value === "true")}
              >
                <MenuItem value="true">True</MenuItem>
                <MenuItem value="false">False</MenuItem>
              </Select>
            </FormControl>

            <TextField onTextChange={setFieldLabel} onChangeErrorReset={setErr} placeholder='Field Label here!' />
            <TextField onTextChange={setFieldName} onChangeErrorReset={setErr} placeholder='Field name here!' />
            <TextField onTextChange={setFieldPlaceholder} onChangeErrorReset={setErr} placeholder='Field placeholder here!' />
            <TextField onTextChange={setFieldDefaultValue} onChangeErrorReset={setErr} placeholder='Field default value here!' />
            <TextField onTextChange={setFieldValidationRule} onChangeErrorReset={setErr} placeholder='Field validation regexp here!' />
          </div>
        </Card>
      ))}
      {/*Button which basically triggers the increment and the useEffect */}
      <div className='mt-8 flex space-x-5'>
        <Button onClick={incrementFieldCount} Icon={PlusIcon} text='Add Field' />
        <Button onClick={incrementFieldCount} Icon={Upload} text='Create Form' />
      </div>
    </Card>
  </>
}
