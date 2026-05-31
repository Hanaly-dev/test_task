from django.contrib import admin
from django.utils.safestring import mark_safe
from adminsortable2.admin import SortableAdminMixin
from .models import SliderImage

@admin.register(SliderImage)
class SliderImageAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ('image_thumbnail', 'title', 'order')
    list_display_links = ('image_thumbnail', 'title')
    search_fields = ('title',)

    def image_thumbnail(self, obj):
        if obj.image:
            return mark_safe(f'<img src="{obj.image.url}" width="100" style="object-fit: cover; border-radius: 4px;" />')
        return "Нет изображения"
    
    image_thumbnail.short_description = "Изображение"
