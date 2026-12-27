import { ImageBackground, ImageStyle, ImageURISource, View, ViewStyle } from "react-native"
import { AutoImage } from "../AutoImage"
import { ThemedStyle } from "@/theme"
import { useAppTheme } from "@/utils/useAppTheme"
import { PressableIcon } from "../Icon"
import { Text } from "../Text"
import { TextField } from "../TextField"
import { router } from "expo-router"

const backgroundImage = require("../../../assets/images/home-hero.png")

export default function ExploreStickyHeader({ logo }: { logo: ImageURISource }) {
  const { themed, theme } = useAppTheme()

  return (
    <View style={themed($stickyContainerStyle)}>
      <ImageBackground source={backgroundImage} style={$backgroundImageStyle}>
        <View style={themed($stickyBarStyle)}>
          <AutoImage source={logo} style={$passryLogoTextStyle} resizeMode="cover" />
          <View style={{ flexDirection: "row", justifyContent: "center", gap: 10 }}>
            <PressableIcon
              icon="notification"
              size={theme.spacing.xl}
              style={{ tintColor: "#FFFFFF" }}
            />
            <PressableIcon
              icon="settings"
              size={theme.spacing.md}
              style={{ tintColor: "white" }}
              onPress={() => router.push("/(main)/settings/account")}
              containerStyle={{
                width: theme.spacing.xl,
                height: theme.spacing.xl,
                borderRadius: 99999,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255, 255, 255, .3)",
                padding: theme.spacing.sm,
              }}
            />
          </View>
        </View>
        <View style={{ paddingBottom: theme.spacing.lg }}>
          <Text text="Welcome, Donn!" preset="heading" style={{ color: "white", margin: 0 }} />
          <TextField
            placeholder="Enter info"
            inputMode="text"
            secureTextEntry
            containerStyle={[themed($textInputStyle)]}
          />
        </View>
      </ImageBackground>
    </View>
  )
}

const $passryLogoTextStyle: ImageStyle = {
  // position: "absolute",
  // top: 2,
  // left: 10,
  width: 140,
  height: 42,
}

const $backgroundImageStyle: ViewStyle = {
  height: "100%",
  paddingHorizontal: 16,
  flexDirection: "column",
  justifyContent: "space-between",
}

const $stickyBarStyle: ThemedStyle<ViewStyle> = () => ({
  width: "100%",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingVertical: 10,
})
const $stickyContainerStyle: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.background,
  maxHeight: 200,
})

const $textInputStyle: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  width: "100%",
  marginTop: spacing.xs,
})
