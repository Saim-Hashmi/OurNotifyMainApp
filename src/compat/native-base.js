import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  Text as RNText,
  TextInput,
  TouchableOpacity,
  View as RNView,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const ICON_NAME_MAP = {
  'ios-search': 'search',
  'md-search': 'search',
  'ios-arrow-back': 'arrow-back',
};

const ButtonContext = React.createContext({ isButton: false, transparent: false });

export const Container = ({ style, children, ...props }) => (
  <RNView style={[{ flex: 1, backgroundColor: '#fff' }, style]} {...props}>
    {children}
  </RNView>
);

export const Root = ({ style, children, ...props }) => (
  <RNView style={[{ flex: 1 }, style]} {...props}>
    {children}
  </RNView>
);

export const Header = ({ style, children, ...props }) => (
  <RNView
    style={[
      {
        height: 56,
        backgroundColor: '#3F51B5',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
      },
      style,
    ]}
    {...props}
  >
    {children}
  </RNView>
);

export const Left = ({ style, children, ...props }) => (
  <RNView style={[{ flexDirection: 'row', alignItems: 'center' }, style]} {...props}>
    {children}
  </RNView>
);

export const Body = ({ style, children, ...props }) => (
  <RNView style={[{ flex: 1, alignItems: 'center', justifyContent: 'center' }, style]} {...props}>
    {children}
  </RNView>
);

export const Right = ({ style, children, ...props }) => (
  <RNView
    style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' }, style]}
    {...props}
  >
    {children}
  </RNView>
);

export const Title = ({ style, children, ...props }) => (
  <RNText style={[{ color: '#fff', fontSize: 18, fontWeight: '600' }, style]} {...props}>
    {children}
  </RNText>
);

export const Content = ({ style, contentContainerStyle, children, ...props }) => (
  <ScrollView
    style={[{ flex: 1 }, style]}
    contentContainerStyle={contentContainerStyle}
    keyboardShouldPersistTaps="handled"
    {...props}
  >
    {children}
  </ScrollView>
);

export const View = ({ flexDirection, style, children, ...props }) => (
  <RNView style={[flexDirection ? { flexDirection } : null, style]} {...props}>
    {children}
  </RNView>
);

export const Text = ({ style, children, ...props }) => {
  const { isButton, transparent } = React.useContext(ButtonContext);
  const defaultColor = isButton && !transparent ? '#fff' : '#000';
  return (
    <RNText style={[{ color: defaultColor }, style]} {...props}>
      {children}
    </RNText>
  );
};

export const H2 = ({ style, children, ...props }) => (
  <RNText style={[{ fontSize: 22, fontWeight: 'bold', color: '#000' }, style]} {...props}>
    {children}
  </RNText>
);

export const Label = ({ style, children, ...props }) => (
  <RNText style={[{ fontSize: 15, color: '#575757', marginBottom: 4 }, style]} {...props}>
    {children}
  </RNText>
);

export const Button = ({
  block,
  transparent,
  success,
  info,
  danger,
  warning,
  style,
  children,
  onPress,
  ...props
}) => {
  let backgroundColor = '#3F51B5';
  if (transparent) backgroundColor = 'transparent';
  else if (success) backgroundColor = '#5cb85c';
  else if (info) backgroundColor = '#62B1F6';
  else if (danger) backgroundColor = '#d9534f';
  else if (warning) backgroundColor = '#f0ad4e';

  return (
    <ButtonContext.Provider value={{ isButton: true, transparent: !!transparent }}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          {
            backgroundColor,
            paddingHorizontal: transparent ? 8 : 14,
            paddingVertical: transparent ? 6 : 10,
            borderRadius: 4,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          },
          block ? { alignSelf: 'stretch' } : null,
          style,
        ]}
        {...props}
      >
        {children}
      </TouchableOpacity>
    </ButtonContext.Provider>
  );
};

export const Icon = ({ name, style, size = 24, children, ...props }) => {
  const { isButton, transparent } = React.useContext(ButtonContext);
  const [fontReady, setFontReady] = React.useState(false);

  React.useEffect(() => {
    let mounted = true;
    Ionicons.loadFont()
      .then(() => {
        if (mounted) setFontReady(true);
      })
      .catch(() => {
        if (mounted) setFontReady(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!name && children) {
    return (
      <RNView style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>
        {children}
      </RNView>
    );
  }

  if (!fontReady) {
    return <RNView style={[{ width: size, height: size }, style]} />;
  }

  const resolvedName = ICON_NAME_MAP[name] || name;
  const defaultColor = isButton && transparent ? '#fff' : '#000';
  return <Ionicons name={resolvedName} size={size} color={defaultColor} style={style} {...props} />;
};

export const Item = ({ style, children, ...props }) => (
  <RNView
    style={[
      {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#D9D5DC',
        paddingHorizontal: 8,
        minHeight: 45,
      },
      style,
    ]}
    {...props}
  >
    {children}
  </RNView>
);

export const Input = ({ style, ...props }) => (
  <TextInput
    style={[{ flex: 1, height: 45, fontSize: 16, paddingHorizontal: 8, color: '#000' }, style]}
    placeholderTextColor="#888"
    {...props}
  />
);

export const Textarea = ({ style, ...props }) => (
  <TextInput
    multiline
    style={[
      {
        fontSize: 15,
        color: '#000',
        textAlignVertical: Platform.OS === 'android' ? 'top' : 'auto',
      },
      style,
    ]}
    placeholderTextColor="#888"
    {...props}
  />
);

export const Spinner = ({ color = '#3F51B5', size = 'large', ...props }) => (
  <ActivityIndicator size={size} color={color} {...props} />
);

export const Card = ({ style, children, ...props }) => (
  <RNView
    style={[
      {
        backgroundColor: '#fff',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginVertical: 4,
        marginHorizontal: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      },
      style,
    ]}
    {...props}
  >
    {children}
  </RNView>
);

export const CardItem = ({ style, children, ...props }) => (
  <RNView style={[{ padding: 10, backgroundColor: '#fff' }, style]} {...props}>
    {children}
  </RNView>
);

export const Form = ({ style, children, ...props }) => (
  <RNView style={style} {...props}>
    {children}
  </RNView>
);

export const Toast = {
  show: ({ text }) => {
    if (text) Alert.alert('', String(text));
  },
};

