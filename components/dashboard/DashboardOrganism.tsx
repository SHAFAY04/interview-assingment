'use client'
import React from 'react'
import Hero from '../common/Hero'
import PrimaryHeading from '../common/PrimaryHeading'
import SecondaryHeading from '../common/SecondaryHeading'
import FlexRow from '../common/FlexCol'
import FlexCol from '../common/FlexCol'
import Button from '../common/Button'
import { ArrowBigRight, HomeIcon, SunMoonIcon } from 'lucide-react'
import { useThemeStore } from '../common/store'

export default function DashboardOrganism() {
  let {changeTheme}=useThemeStore()

  return (
    <div className='flex justify-center items-center min-h-screen'>
      <Hero>
        <PrimaryHeading text='Formify'/>
        <SecondaryHeading  text='Your everyday Form Builder!'/>
        <FlexCol>
          <Button href='/home' Icon={ArrowBigRight} text='Lets Try!'/>
          <Button onClick={changeTheme} Icon={SunMoonIcon} text='Switch Theme!'/>

        </FlexCol>
      </Hero>
    </div>
  )
}
