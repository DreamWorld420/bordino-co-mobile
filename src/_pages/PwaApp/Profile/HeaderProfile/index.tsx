import Box from '@libs/components/atoms/Box'
import styled from '@libs/styles/styled'
import Avatar from '@libs/components/atoms/Avatar'
import Typography from '@libs/components/atoms/Typography'
import Button from '@/libs/components/atoms/Button'
import {memo} from 'react'

interface Props {
  image: string
  name: string
  phoneNumber?: string | number
  onEditProfile: () => void
}

function HeaderProfile({
  image,
  name,
  phoneNumber,
  onEditProfile,
}: Readonly<Props>) {
  return (
    <Wrapper>
      <Avatar sx={{width: 64, height: 64}} src={image} />
      <Typography variant='16-medium'>{name}</Typography>
      {phoneNumber && (
        <Typography variant='12-medium'>0{phoneNumber}</Typography>
      )}
      <Button onClick={onEditProfile}>ویرایش پروفایل</Button>
    </Wrapper>
  )
}

export default memo(HeaderProfile)

const Wrapper = styled(Box)(({theme}) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  justifyContent: 'center',
  alignItems: 'center',
}))
