from rest_framework import serializers
from .models import Ticket
from .services import analyze_ticket

class TicketSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ticket
        fields = '__all__'
        read_only_fields = ['category', 'priority', 'summary']

    def create(self, validated_data):
        category, priority, summary = analyze_ticket(validated_data['description'])

        validated_data['category'] = category
        validated_data['priority'] = priority
        validated_data['summary'] = summary

        return super().create(validated_data)