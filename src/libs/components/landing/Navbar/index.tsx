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
import MenuIcon from '@mui/icons-material/Menu'

const LandingButton = styled(Button)(() => ({
  borderRadius: 16,
}))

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
          paddingInline: {xs: '16px !important', lg: '80px !important'},
        }}
      >
        <Box display='flex' alignItems='center'>
          <MenuIcon
            fontSize='large'
            sx={{
              fill: theme => theme.bdn.grey.g600,
            }}
          />
          <ImageBox
            src={LOGO_ADDRESS}
            height={48}
            sx={{
              display: {lg: 'none', xs: 'block'},
              marginInlineStart: {xs: 1, lg: 0},
            }}
          />
        </Box>
        <LandingButton onClick={redirectToApp}>نصب اپلکیشن</LandingButton>

        <Box display={{lg: 'flex', xs: 'none'}} gap={1.5} alignItems={'center'}>
          <ImageBox src={LOGO_ADDRESS} height={70} />
          <Typography variant='23-bold' color='primary'>
            بردینو
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

const AppBar = styled(BaseAppBar)(({theme}) => ({
  [theme.breakpoints.up('xs')]: {
    height: 80,
  },
  [theme.breakpoints.up('lg')]: {
    height: 104,
  },

  display: 'flex',
  justifyContent: 'center',
  backgroundColor: theme.palette['primary-light'][200],
  boxShadow: theme.shadows[0],
  position: 'static',
}))
