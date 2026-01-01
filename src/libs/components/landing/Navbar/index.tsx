import BaseAppBar from '@libs/components/atoms/AppBar'
import Box from '@libs/components/atoms/Box'
import Toolbar from '@libs/components/atoms/Toolbar'
import Button from '@libs/components/atoms/Button'
import Typography from '@libs/components/atoms/Typography'
import ImageBox from '@libs/components/ImageBox'
import styled from '@libs/styles/styled'
import {useCallback} from 'react'
import {useRouter} from 'next/navigation'
import {APP_HOME, MAIN_APP} from '@/constants/routes'
import {LOGO_ADDRESS} from '@/constants/imagePaths'
import useAuthStore from '@/libs/stores/authStore'

export default function Navbar() {
  const {push} = useRouter()
  const {isLoggedIn} = useAuthStore()
  const redirectToApp = useCallback(() => {
    isLoggedIn ? push(MAIN_APP.path) : push(APP_HOME.path)
  }, [isLoggedIn, push])

  return (
    <AppBar>
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          paddingInline: {xs: '16px !important', lg: '50px !important'},
        }}
      >
        <Box display={'flex'} gap={1.5} alignItems={'center'}>
          <ImageBox src={LOGO_ADDRESS} height={70} />
          <Typography variant='23-bold' color='primary'>
            بردینو
          </Typography>
        </Box>
        <Button onClick={redirectToApp}>! شروع کنید</Button>
      </Toolbar>
    </AppBar>
  )
}

const AppBar = styled(BaseAppBar)(({theme}) => ({
  borderBottom: `2px solid ${theme.palette.grey[300]}`,
  height: 120,
  justifyContent: 'center',
  backgroundColor: theme.palette.common.white,
  boxShadow: theme.shadows[0],
  position: 'static',
}))
