from rest_framework.response import Response

def success_response(data, message="Success"):
    return Response({
        "success": True,
        "message": message,
        "data": data
    })

def error_response(message="Error"):
    return Response({
        "success": False,
        "message": message,
        "data": None
    })