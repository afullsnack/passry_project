import { Button, Card, Icon, PressableIcon, Screen, Switch, Text } from "@/components"
import { ThemedStyle } from "@/theme"
import { useAppTheme } from "@/utils/useAppTheme"
import { View, ViewStyle } from "react-native"
import {
  Calendar,
  Camera,
  ComputerIcon,
  HousePlusIcon,
  LockKeyholeOpen,
  Plus,
  UsersIcon,
  XCircleIcon,
} from "lucide-react-native"

export default function AccountSettings() {
  const { themed } = useAppTheme()

  return (
    <Screen safeAreaEdges={["top"]} contentContainerStyle={themed($container)} preset="auto">
      <View style={themed($screenContainer)}>
        <ProfileImage />
        <Security />
        <Organization />
        <ActiveDevices />
      </View>
    </Screen>
  )
}

const $profileImageUpload: ViewStyle = {
  borderWidth: 1,
  borderColor: "rgba(225, 225, 225, 0.2)",
  borderRadius: 10,
  padding: 30,
}
const $container: ThemedStyle<ViewStyle> = ({ colors }) => ({
  // flex: 1,
  backgroundColor: colors.background,
})

const $screenContainer: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flexShrink: 1,
  flexGrow: 1,
  // flexBasis: "60%",
  justifyContent: "center",
  gap: spacing.lg,
  paddingHorizontal: spacing.md,
})

function ProfileImage() {
  return (
    <View>
      <Text preset="subheading" text="Your profile" />
      <Text preset="default" text="Update your personal and organization information" />

      <View style={$profileImageUpload}>
        <Icon icon="ladybug" />
      </View>
    </View>
  )
}

function Security() {
  const { theme } = useAppTheme()
  return (
    <View
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.3)",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.colors.palette.neutral300,
      }}
    >
      <View
        style={{
          padding: 10,
        }}
      >
        <Text preset="subheading" text="Password and Security" />
        <Text
          preset="default"
          text="Change your password, or enable 2FA login for a more secure login experience."
        />
      </View>
      <Card
        style={{
          shadowOffset: { width: 0, height: 0 },
          shadowColor: "transparent",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 0,
        }}
        headingStyle={{ color: "white", fontSize: 18 }}
        contentStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: 14 }}
        heading="Change accounts password"
        content={`Change your password and re-login with your new password`}
        LeftComponent={<Calendar style={{ marginVertical: 30 }} color="white" />}
        FooterComponent={<Button text="Change password" />}
      />
      <Card
        style={{
          shadowOffset: { width: 0, height: 0 },
          shadowColor: "transparent",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 0,
        }}
        headingStyle={{ color: "white", fontSize: 18 }}
        contentStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: 14 }}
        heading="Enable 2FA Login"
        content={`Secure your account with two-factor authentication`}
        LeftComponent={<LockKeyholeOpen style={{ marginVertical: 30 }} color="white" />}
        FooterComponent={<Switch />}
      />
    </View>
  )
}

function Organization() {
  const { theme } = useAppTheme()
  return (
    <View
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.3)",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.colors.palette.neutral300,
      }}
    >
      <View
        style={{
          padding: 10,
        }}
      >
        <Text preset="subheading" text="Organization" />
        <Text
          preset="default"
          text="Update organization settings. Add or remove a team member, set permissions for each team member."
        />
      </View>
      <Card
        style={{
          shadowOffset: { width: 0, height: 0 },
          shadowColor: "transparent",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 0,
        }}
        headingStyle={{ color: "white", fontSize: 18 }}
        contentStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: 14 }}
        heading="Change organization name"
        content={`Update the name of your organization`}
        LeftComponent={<HousePlusIcon style={{ marginVertical: 30 }} color="white" />}
        FooterComponent={<Button text="Change name" />}
      />
      <Card
        style={{
          shadowOffset: { width: 0, height: 0 },
          shadowColor: "transparent",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 0,
        }}
        headingStyle={{ color: "white", fontSize: 18 }}
        contentStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: 14 }}
        heading="Go far with your team"
        content={`Add, remove or set permissions for your team members`}
        LeftComponent={<UsersIcon style={{ marginVertical: 30 }} color="white" />}
        RightComponent={
          <Button style={{ width: 50, height: 30, marginVertical: 20 }}>
            <Plus color="white" />
          </Button>
          // <PressableIcon icon="more" style={{ marginVertical: 30 }} />
        }
      />
      <Card
        style={{
          shadowOffset: { width: 0, height: 0 },
          shadowColor: "transparent",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 0,
        }}
        ContentComponent={
          <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
            <XCircleIcon color="white" />
            <Text text="No team yet!" />
          </View>
        }
      />
    </View>
  )
}

function ActiveDevices() {
  const { theme } = useAppTheme()
  return (
    <View
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.3)",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.colors.palette.neutral300,
      }}
    >
      <View
        style={{
          padding: 10,
        }}
      >
        <Text preset="subheading" text="Active Devices" />
        <Text
          preset="default"
          text="See the list of devices you are currently signed into Passry from."
        />
      </View>
      <Card
        style={{
          shadowOffset: { width: 0, height: 0 },
          shadowColor: "transparent",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 0,
        }}
        headingStyle={{ color: "white", fontSize: 18 }}
        contentStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: 14 }}
        heading="Macintosh"
        content={`102.90.101.243`}
        LeftComponent={<ComputerIcon style={{ marginVertical: 10 }} color="white" />}
      />
    </View>
  )
}
