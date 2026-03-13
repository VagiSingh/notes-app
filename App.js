import React, { useState } from "react";
import {
View,
Text,
TextInput,
TouchableOpacity,
FlatList,
StyleSheet,
Alert,
SafeAreaView,
StatusBar,
ScrollView
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

/* ------------------------------------------------ */
/* ---------------- VALIDATION -------------------- */
/* ------------------------------------------------ */

const validateEmail = (email) => {
const regex = /\S+@\S+\.\S+/;
return regex.test(email);
};

const validatePassword = (password) => {
const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
return regex.test(password);
};

/* ------------------------------------------------ */
/* ---------------- LOGIN SCREEN ------------------ */
/* ------------------------------------------------ */

function LoginScreen({ navigation, setUser, darkMode }) {

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleLogin = () => {

if(email.trim()===""){
Alert.alert("Missing Email","Please enter your email");
return;
}

if(!validateEmail(email)){
Alert.alert(
"Invalid Email",
"Email must look like example@email.com"
);
return;
}

if(password.trim()===""){
Alert.alert("Missing Password","Please enter your password");
return;
}

if(!validatePassword(password)){
Alert.alert(
"Invalid Password Format",
"Password must:\n• be at least 6 characters\n• include letters\n• include numbers\nExample: test123"
);
return;
}

setUser(email);
navigation.navigate("Notes");

};

return(

<SafeAreaView style={[styles.container,darkMode && styles.dark]}>

<ScrollView>

<Text style={[styles.title,darkMode && styles.darkText]}>
Notes Application
</Text>

<Text style={[styles.label,darkMode && styles.darkText]}>
Email
</Text>

<TextInput
style={[styles.input,darkMode && styles.darkInput]}
placeholder="example@email.com"
placeholderTextColor="#888"
value={email}
onChangeText={setEmail}
/>

<Text style={[styles.label,darkMode && styles.darkText]}>
Password
</Text>

<TextInput
style={[styles.input,darkMode && styles.darkInput]}
placeholder="Password"
placeholderTextColor="#888"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
<Text style={styles.btnText}>LOGIN</Text>
</TouchableOpacity>

<TouchableOpacity onPress={()=>navigation.navigate("Signup")}>
<Text style={styles.link}>Create Account</Text>
</TouchableOpacity>

</ScrollView>

</SafeAreaView>

);
}

/* ------------------------------------------------ */
/* ---------------- SIGNUP SCREEN ----------------- */
/* ------------------------------------------------ */

function SignupScreen({ navigation, darkMode }){

const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleSignup = () => {

if(username.trim()===""){
Alert.alert("Username Missing","Please enter username");
return;
}

if(email.trim()===""){
Alert.alert("Email Missing","Please enter email");
return;
}

if(!validateEmail(email)){
Alert.alert(
"Invalid Email",
"Email must look like example@email.com"
);
return;
}

if(password.trim()===""){
Alert.alert("Password Missing","Please enter password");
return;
}

if(!validatePassword(password)){
Alert.alert(
"Invalid Password",
"Password must:\n• be at least 6 characters\n• contain letters\n• contain numbers\nExample: test123"
);
return;
}

Alert.alert(
"Account Created",
"Signup successful. Please login."
);

navigation.navigate("Login");

};

return(

<SafeAreaView style={[styles.container,darkMode && styles.dark]}>

<ScrollView>

<Text style={[styles.title,darkMode && styles.darkText]}>
Signup
</Text>

<Text style={[styles.label,darkMode && styles.darkText]}>
Username
</Text>

<TextInput
style={[styles.input,darkMode && styles.darkInput]}
placeholder="Enter username"
placeholderTextColor="#888"
value={username}
onChangeText={setUsername}
/>

<Text style={[styles.label,darkMode && styles.darkText]}>
Email
</Text>

<TextInput
style={[styles.input,darkMode && styles.darkInput]}
placeholder="example@email.com"
placeholderTextColor="#888"
value={email}
onChangeText={setEmail}
/>

<Text style={[styles.label,darkMode && styles.darkText]}>
Password
</Text>

<TextInput
style={[styles.input,darkMode && styles.darkInput]}
placeholder="Password"
placeholderTextColor="#888"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity style={styles.signupBtn} onPress={handleSignup}>
<Text style={styles.btnText}>SIGNUP</Text>
</TouchableOpacity>

</ScrollView>

</SafeAreaView>

);
}

/* ------------------------------------------------ */
/* ---------------- NOTES SCREEN ------------------ */
/* ------------------------------------------------ */

function NotesScreen({ navigation, notes, setNotes, darkMode, toggleTheme }){

const [text,setText]=useState("");

const addNote = () => {

if(text.trim()===""){
Alert.alert("Empty Note","Please write something before adding.");
return;
}

setNotes([...notes,{id:Date.now().toString(),text}]);
setText("");

};

const deleteNote = (id)=>{
setNotes(notes.filter(n=>n.id!==id));
};

return(

<SafeAreaView style={[styles.container,darkMode && styles.dark]}>

<Text style={[styles.title,darkMode && styles.darkText]}>
My Notes
</Text>

<TouchableOpacity style={styles.themeBtn} onPress={toggleTheme}>
<Text style={styles.btnText}>
{darkMode ? "LIGHT MODE" : "DARK MODE"}
</Text>
</TouchableOpacity>

<TextInput
style={[styles.input,darkMode && styles.darkInput]}
placeholder="Write a note..."
placeholderTextColor="#888"
value={text}
onChangeText={setText}
/>

<TouchableOpacity style={styles.addBtn} onPress={addNote}>
<Text style={styles.btnText}>ADD NOTE</Text>
</TouchableOpacity>

<FlatList
data={notes}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(

<View style={[styles.noteCard,darkMode && styles.darkCard]}>

<Text style={[styles.noteText,darkMode && styles.darkText]}>
{item.text}
</Text>

<TouchableOpacity
style={styles.deleteBtn}
onPress={()=>deleteNote(item.id)}
>
<Text style={styles.btnText}>DELETE</Text>
</TouchableOpacity>

</View>

)}
/>

<TouchableOpacity
style={styles.profileBtn}
onPress={()=>navigation.navigate("Profile")}
>
<Text style={styles.btnText}>PROFILE</Text>
</TouchableOpacity>

</SafeAreaView>

);
}

/* ------------------------------------------------ */
/* ---------------- PROFILE SCREEN ---------------- */
/* ------------------------------------------------ */

function ProfileScreen({ user, darkMode }){

return(

<View style={[styles.container,darkMode && styles.dark]}>

<Text style={[styles.title,darkMode && styles.darkText]}>
Profile
</Text>

<Text style={[styles.profileText,darkMode && styles.darkText]}>
Logged in as:
</Text>

<Text style={[styles.profileText,darkMode && styles.darkText]}>
{user}
</Text>

</View>

);
}

/* ------------------------------------------------ */
/* ---------------- APP ROOT ---------------------- */
/* ------------------------------------------------ */

export default function App(){

const [notes,setNotes]=useState([]);
const [user,setUser]=useState("");
const [darkMode,setDarkMode]=useState(false);

const toggleTheme = ()=>{
setDarkMode(!darkMode);
};

return(

<NavigationContainer>

<Stack.Navigator>

<Stack.Screen name="Login">
{(props)=>(<LoginScreen {...props} setUser={setUser} darkMode={darkMode}/>)}
</Stack.Screen>

<Stack.Screen name="Signup">
{(props)=>(<SignupScreen {...props} darkMode={darkMode}/>)}
</Stack.Screen>

<Stack.Screen name="Notes">
{(props)=>(<NotesScreen {...props}
notes={notes}
setNotes={setNotes}
darkMode={darkMode}
toggleTheme={toggleTheme}
/>)}
</Stack.Screen>

<Stack.Screen name="Profile">
{(props)=>(<ProfileScreen {...props} user={user} darkMode={darkMode}/>)}
</Stack.Screen>

</Stack.Navigator>

</NavigationContainer>

);
}

/* ------------------------------------------------ */
/* ---------------- STYLES ------------------------ */
/* ------------------------------------------------ */

const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:"#f5f7fb"
},

dark:{
backgroundColor:"#121212"
},

title:{
fontSize:30,
fontWeight:"bold",
marginBottom:20
},

darkText:{
color:"white"
},

label:{
fontSize:16,
marginBottom:5
},

input:{
borderWidth:1,
borderColor:"#ccc",
padding:12,
marginBottom:12,
backgroundColor:"white"
},

darkInput:{
backgroundColor:"#1e1e1e",
color:"white",
borderColor:"#444"
},

loginBtn:{
backgroundColor:"#2962FF",
padding:14,
alignItems:"center",
marginBottom:10
},

signupBtn:{
backgroundColor:"#00C853",
padding:14,
alignItems:"center"
},

addBtn:{
backgroundColor:"#6200EA",
padding:14,
alignItems:"center",
marginBottom:10
},

deleteBtn:{
backgroundColor:"#D50000",
padding:10,
marginTop:10
},

profileBtn:{
backgroundColor:"#0091EA",
padding:14,
marginTop:10,
alignItems:"center"
},

themeBtn:{
backgroundColor:"#FF6D00",
padding:12,
marginBottom:12,
alignItems:"center"
},

btnText:{
color:"white",
fontWeight:"bold"
},

link:{
color:"#2962FF",
marginTop:10
},

noteCard:{
backgroundColor:"white",
padding:15,
marginBottom:10
},

darkCard:{
backgroundColor:"#1e1e1e"
},

noteText:{
fontSize:16
},

profileText:{
fontSize:16,
marginBottom:10
}

});