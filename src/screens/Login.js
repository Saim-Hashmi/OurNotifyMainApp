import React, { Component } from 'react';
import { Keyboard, TouchableOpacity, Image, TextInput, KeyboardAvoidingView, ActivityIndicator } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container, Header, Content, Form, Item, Input, View, H2, Button, Text, Icon, Label, Root } from '../compat/native-base';
import api from './Api'


export default class FormExample extends Component {
    constructor() {
        super()
        this.state = {
            email: '',
            password: '',
            isloading: false
        }

    }

    componentWillMount() {
        AsyncStorage.getItem('user').then((val) => {
            var value = JSON.parse(val)
            if (value != null) {
                this.props.navigation.replace("Support")
            }
        })
    }

    async sendRequest(ref) {
        Keyboard.dismiss()
        var email = ref.state.email
        var pass = ref.state.password
        if (email == "") {
            alert("Email is Empty")

        } else if (pass == "") {
            alert("Password is Empty")
        } else {
            this.setState({
                isloading: true
            })
            let Params = "?tab=login&username=" + email + "&password=" + pass
            try {
                let resp = await api.get(Params)
                if (resp.status == 1) {
                    AsyncStorage.setItem('user', JSON.stringify(resp))
                    this.setState({
                        isloading: true
                    })
                    this.props.navigation.replace("Support")

                } else {
                    alert(resp.msg)
                }

            } catch (error) {
                alert(error)
            }
        }
    }

    render() {
        return (
            <KeyboardAvoidingView style={{ flex: 1, }} behavior='padding'>
                <Container>

                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >
                        <View  >
                            <Image source={require('../imgs/logo.png')} style={{ height: 200, width: 200, resizeMode: 'contain', justifyContent: 'center', alignItems: 'center' }} />

                            <Text style={{ textAlign: "center", color: '#000' }}> Customer Support Portal </Text>

                        </View>
                        < View style={{ width: '80%', justifyContent: 'center', marginTop: 30 }}>
                            <Label>User Name</Label>


                            <TextInput
                                onChangeText={email => {

                                    this.setState({ email })

                                }}

                                style={{ borderColor: '#E6E6E6', borderWidth: 1, borderRadius: 4, paddingTop: 10, paddingBottom: 10, backgroundColor: '#FFF', padding: 10 }}></TextInput>

                            <Label style={{ marginTop: 10 }}>Password</Label>


                            <TextInput
                                secureTextEntry={true}
                                onChangeText={password => {

                                    this.setState({ password })

                                }}

                                style={{ borderColor: '#E6E6E6', borderRadius: 4, borderWidth: 1, paddingTop: 10, paddingBottom: 10, backgroundColor: '#FFF', padding: 10 }}></TextInput>



                            <Button block
                                onPress={() => {
                                    this.sendRequest(this)
                                }}
                                style={{ marginTop: 20, marginLeft: 20, borderRadius: 4, marginRight: 20, }}><Text>login</Text></Button>
                        </View>



                        {/* </Form> */}
                    </View>

                    {this.state.isloading && <View style={{ bottom: 0, top: 0, right: 0, left: 0, position: 'absolute', justifyContent: 'center', flex: 1 }}>
                        <ActivityIndicator size="large" color="#0000ff" />
                    </View>}

                </Container>
            </KeyboardAvoidingView>
        );
    }
}