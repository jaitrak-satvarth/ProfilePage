unusual code:->
App.js:
    import React from "react";
import "./App.css";
import Login from "./Login";

function App() {
  // const [data, setData] = useState([]);

  // async function fetchData() {
  //   console.log(import.meta.env.VITE_API_URL, "hdsaihdio");
  //   try {
  //     const responce = await fetch(
  //       `${import.meta.env.VITE_API_URL}profileuser`
  //     );
  //     console.log(responce, "response");
  //     if (!responce.ok) {
  //       throw new Error("Network responce is not ok");
  //     }
  //     const result = await responce.json();
  //     console.log(result, "jhdgsf");
  //     setData(result);
  //     console.log(data, "data");
  //   } catch (error) {
  //     console.log("Error Fatching Data:- ", error);
  //   }
  // }

  // useEffect(() => {
  //   fetchData();
  // }, []);

  return (
    <>
      {/* <div>
        <h1>Hello World</h1>
        {data && (
          <div>
            {data.map((item, index) => (
              <div key={index}>{item.name}</div>
            ))}
          </div>
        )}
      </div> */}
      <Login />
    </> 
  );
}

export default App;










Login.jsx:-

// // import React from 'react';
// // import {
// //   MDBBtn,
// //   MDBContainer,
// //   MDBCard,
// //   MDBCardBody,
// //   MDBInput,
// //   MDBIcon,
// //   MDBRow,
// //   MDBCol,
// //   MDBCheckbox
// // }
// // from 'mdb-react-ui-kit';
// import './Login.css';

// export default function Login() {
//   return (
//     <>

//     </>
//     // <MDBContainer fluid className='my-5'>

//     //   <MDBRow className='g-0 align-items-center'>
//     //     <MDBCol col='6'>

//     //       <MDBCard className='my-5 cascading-right' style={{background: 'hsla(0, 0%, 100%, 0.55)',  backdropFilter: 'blur(30px)'}}>
//     //         <MDBCardBody className='p-5 shadow-5 text-center'>

//     //           <h2 className="fw-bold mb-5">Sign up now</h2>

//     //           <MDBRow>
//     //             <MDBCol col='6'>
//     //               <MDBInput wrapperClass='mb-4' label='First name' id='form1' type='text'/>
//     //             </MDBCol>

//     //             <MDBCol col='6'>
//     //               <MDBInput wrapperClass='mb-4' label='Last name' id='form2' type='text'/>
//     //             </MDBCol>
//     //           </MDBRow>

//     //           <MDBInput wrapperClass='mb-4' label='Email' id='form3' type='email'/>
//     //           <MDBInput wrapperClass='mb-4' label='Password' id='form4' type='password'/>

//     //           <div className='d-flex justify-content-center mb-4'>
//     //             <MDBCheckbox name='flexCheck' value='' id='flexCheckDefault' label='Subscribe to our newsletter' />
//     //           </div>

//     //           <MDBBtn className='w-100 mb-4' size='md'>sign up</MDBBtn>

//     //           <div className="text-center">

//     //             <p>or sign up with:</p>

//     //             <MDBBtn tag='a' color='none' className='mx-3' style={{ color: '#1266f1' }}>
//     //               <MDBIcon fab icon='facebook-f' size="sm"/>
//     //             </MDBBtn>

//     //             <MDBBtn tag='a' color='none' className='mx-3' style={{ color: '#1266f1' }}>
//     //               <MDBIcon fab icon='twitter' size="sm"/>
//     //             </MDBBtn>

//     //             <MDBBtn tag='a' color='none' className='mx-3' style={{ color: '#1266f1' }}>
//     //               <MDBIcon fab icon='google' size="sm"/>
//     //             </MDBBtn>

//     //             <MDBBtn tag='a' color='none' className='mx-3' style={{ color: '#1266f1' }}>
//     //               <MDBIcon fab icon='github' size="sm"/>
//     //             </MDBBtn>

//     //           </div>

//     //         </MDBCardBody>
//     //       </MDBCard>
//     //     </MDBCol>

//     //     <MDBCol col='6'>
//     //       <img src="https://mdbootstrap.com/img/new/ecommerce/vertical/004.jpg" class="w-100 rounded-4 shadow-4"
//     //         alt="" fluid/>
//     //     </MDBCol>

//     //   </MDBRow>

//     // </MDBContainer>
//   );
// }











Backend/userprofile/profileuser/api/views.py:-->
# from rest_framework import viewsets
# from .serializers import ProductSerializer
# from ..models import Product
# import random
# from django.shortcuts import render
# from django.utils.timezone import now
# from django.core.mail import send_mail
# from rest_framework import generics, permissions
# from rest_framework.views import APIView
# from rest_framework.authtoken.views import ObtainAuthToken
# from rest_framework.authtoken.models import Token
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import IsAuthenticated
# from ..models import User
# from datetime import timedelta
# from .serializers import UserSerializer, RegisterSerializer
# from django.conf import settings

# class ProductViewSet(viewsets.ModelViewSet):
#     queryset = Product.objects.all()
#     serializer_class = ProductSerializer


# class RequestOTPView(APIView):
#     permission_classes = [IsAuthenticated]
#     def post(self, request):
#         serializer = UserSerializer(data=request.data)
#         if serializer.is_valid():
#             email = serializer.validated_data['email']
#             otp = str(random.randint(100000, 999999))

#             # (optional: delete old otp)
#             User.objects.filter(email=email).delete()
#             User.objects.create(email=email, otp=otp)

#             # Send email
#             send_mail(
#                 subject="Your OTP Code",
#                 message=f"Your OTP is {otp}",
#                 from_email="jaitrakpatel3824@gmail.com",
#                 recipient_list=[email],
#             )
#             return Response({'message': 'OTP sent to email.'})
#         return Response(serializer.errors, status=400)

# class VerifyOTPView(APIView):
#     permission_classes = [IsAuthenticated]
#     def post(self, request):
#         serializer = UserSerializer(data=request.data)
#         if serializer.is_valid():
#             email = serializer.validated_data['email']
#             otp = serializer.validated_data['otp']

#             try:
#                 otp_record = User.objects.get(email=email, otp=otp)
#                 # check if expired (valid for 5 min)
#                 if now() > otp_record.created_at + timedelta(minutes=5):
#                     return Response({'error': 'OTP expired'}, status=400)
#                 otp_record.delete()  # delete after use
#                 return Response({'message': 'OTP verified'})
#                 print(serializer.errors)
#             except User.DoesNotExist:
#                 return Response({'error': 'Invalid OTP'}, status=400)
#         return Response(serializer.errors, status=400)

# class RegisterUser(generics.CreateAPIView):
#     queryset = User.objects.all()
#     serializer_class = RegisterSerializer
#     permission_classes = [permissions.AllowAny]
#     def create(self, request, *args, **kwargs):
#         serializer = self.get_serializer(data=request.data)
#         serializer.is_valid(raise_exception=True)
#         user = serializer.save()
#         token, created = Token.objects.get_or_create(user=user)
#         return Response({
#             'message': 'User registered successfully',
#             'user': {
#                 'id': user.id,
#                 'username': user.username,
#                 'email': user.email,
#             },
#             'token': token.key,
#         }, status=status.HTTP_201_CREATED)

# class CustomAuthToken(ObtainAuthToken):
#     permission_classes = [IsAuthenticated]
#     def post(self, request, *args, **kwargs):
#         response = super().post(request, *args, **kwargs)
#         token = Token.objects.get(key=response.data['token'])
#         return Response({'token': token.key, 'user_id': token.user_id})

# class VerifyTokenView(APIView):
#     permission_classes = [IsAuthenticated]
    
#     def post(self, request):
#         user = request.user
#         serializer = UserSerializer(user)
#         return Response({
#             'verified': True,
#             'user': serializer.data
#         }, status=status.HTTP_200_OK)

# class UserViewSet(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self , request):
#         obj = User.objects.all()
#         serializer = UserSerializer(obj , many = True)
#         return Response(serializer.data)
    
#     def post(self , request):
#         serializer = UserSerializer(data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data, status=status.HTTP_201_CREATED)
#         return Response(serializer.errors)

#     def put(self , request):
#         user = request.user
#         serializer = UserSerializer(user, data=request.data, partial=True)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data)
#         return Response(serializer.errors)
#     def delete(self , request):
#         userid = request.data.get('id')
#         obj = User.objects.get(id = userid)
#         obj.delete()
#         return Response({'massage':'Person deleted'})

